const DISTANCE_FIELDS = Object.freeze(["burrow", "climb", "fly", "swim", "walk"]);
const SENSE_FIELDS = Object.freeze(["blindsight", "darkvision", "tremorsense", "truesight"]);
const TEMPLATE_FIELDS = Object.freeze(["size", "width", "height"]);

function roundToTwoDecimals(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function convertScalar(value, factor) {
  if (value === 0 || value === null || value === undefined || value === "") return value;
  if (typeof value !== "number" && typeof value !== "string") return value;
  if (typeof value === "string" && !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value.trim())) return value;

  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return value;
  return roundToTwoDecimals(numeric * factor);
}

export function poundsToKilograms(value) {
  return convertScalar(value, 0.5);
}

export function feetToMetres(value) {
  return convertScalar(value, 0.3);
}

export function milesToKilometres(value) {
  return convertScalar(value, 1.5);
}

function distanceConverter(units) {
  if (units === "ft") return { convert: feetToMetres, units: "m" };
  if (units === "mi") return { convert: milesToKilometres, units: "km" };
  return null;
}

function convertFields(value, fields, sourceUnits, includeUnits, formulas = false) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  const conversion = distanceConverter(sourceUnits);
  if (!conversion) return value;

  if (formulas && fields.some(field => {
    const original = value[field];
    if (typeof original !== "string" || !original.trim()) return false;
    const references = original.match(/@[\w.]+/g) ?? [];
    if (references.some(reference => !["@item.level", "@scaling", "@scaling.increase"].includes(reference))) {
      return true;
    }
    if (Number.isFinite(Number(original))) return false;
    return !/^(?=.*[+*/@()\-])[\w\s.@+*/(),\-]+$/.test(original);
  })) return value;

  const converted = { ...value };
  for (const field of fields) {
    if (!Object.hasOwn(value, field)) continue;
    const original = value[field];
    const result = conversion.convert(original);
    if (formulas && typeof original === "string" && original.trim() && result === original
      && /^(?=.*[+*/@()\-])[\w\s.@+*/(),\-]+$/.test(original)) {
      const factor = sourceUnits === "ft" ? 0.3 : 1.5;
      converted[field] = `(${original}) * ${factor}`;
    } else converted[field] = result;
  }
  if (includeUnits) converted.units = conversion.units;
  return converted;
}

export function convertRange(range) {
  return convertFields(range, ["value", "long"], range?.units, true, true);
}

export function convertMovement(movement) {
  return convertFields(movement, DISTANCE_FIELDS, movement?.units, true);
}

export function convertSenses(senses, fallbackUnits) {
  const sourceUnits = senses?.units ?? fallbackUnits;
  return convertFields(senses, SENSE_FIELDS, sourceUnits, Object.hasOwn(senses ?? {}, "units"));
}

export function convertTemplate(template) {
  return convertFields(template, TEMPLATE_FIELDS, template?.units, true, true);
}

function readFlag(document, scope, key) {
  if (typeof document?.getFlag === "function") return document.getFlag(scope, key);
  return document?.flags?.[scope]?.[key];
}

function blocksConversion(document) {
  return Boolean(
    readFlag(document, "babele", "translated") ||
    readFlag(document, "dnd5e-it-translation", "converted")
  );
}

export function buildActorMetricUpdate(actor) {
  if (!actor || blocksConversion(actor)) return null;

  const updates = {};
  const movement = actor.system?.attributes?.movement;
  const convertedMovement = convertMovement(movement);
  const movementUnits = distanceConverter(movement?.units) ? movement.units : undefined;

  if (convertedMovement !== movement) {
    updates["system.attributes.movement"] = convertedMovement;
  }

  const senses = actor.system?.attributes?.senses;
  const convertedSenses = convertSenses(senses, movementUnits);
  if (convertedSenses !== senses) {
    updates["system.attributes.senses"] = convertedSenses;
  }

  const tokenConverter = distanceConverter(movementUnits)?.convert;
  if (tokenConverter && actor.prototypeToken) {
    for (const field of ["dimSight", "brightSight"]) {
      if (Object.hasOwn(actor.prototypeToken, field)) {
        updates[`prototypeToken.${field}`] = tokenConverter(actor.prototypeToken[field]);
      }
    }
  }

  if (movementUnits && actor.system?.traits && Object.hasOwn(actor.system.traits, "weight")) {
    updates["system.traits.weight"] = poundsToKilograms(actor.system.traits.weight);
  }

  return Object.keys(updates).length ? updates : null;
}

export function buildItemMetricUpdate(item) {
  if (!item || blocksConversion(item)) return null;

  const updates = {};
  const system = item._source?.system ?? item.system;
  const range = system?.range;
  const convertedRange = convertRange(range);
  if (convertedRange !== range) updates["system.range"] = convertedRange;

  const template = system?.target?.template;
  const convertedTemplate = convertTemplate(template);
  if (convertedTemplate !== template) updates["system.target.template"] = convertedTemplate;

  const activities = system?.activities;
  if (activities && typeof activities === "object" && !Array.isArray(activities)) {
    for (const [id, activity] of Object.entries(activities)) {
      const range = activity.range;
      const convertedRange = convertRange(range);
      if (convertedRange !== range) updates[`system.activities.${id}.range`] = convertedRange;

      const template = activity.target?.template;
      const convertedTemplate = convertTemplate(template);
      if (convertedTemplate !== template) updates[`system.activities.${id}.target.template`] = convertedTemplate;
    }
  }

  return Object.keys(updates).length ? updates : null;
}

/** Apply metric dimensions to Babele's translation payload before it is merged. */
export function convertBabeleItemDimensions(source, translated) {
  if (!source?.system || !translated || typeof translated !== "object") return false;
  const system = foundry.utils.mergeObject(source.system, translated.system ?? {}, { inplace: false });
  const updates = buildItemMetricUpdate({ system });
  if (!updates) return false;

  for (const [path, value] of Object.entries(updates)) {
    foundry.utils.setProperty(translated, path, value);
  }
  return true;
}

export function convertBabeleDocumentDimensions({ metadata, source, translated }) {
  if (metadata?.type === "Item") return convertBabeleItemDimensions(source, translated);
  if (metadata?.type !== "Actor" || !Array.isArray(source?.items)) return false;

  const items = Array.isArray(translated.items) ? translated.items : structuredClone(source.items);
  const originals = new Map(source.items.map(item => [item._id, item]));
  let changed = false;
  for (const item of items) {
    const original = originals.get(item._id);
    if (original && convertBabeleItemDimensions(original, item)) changed = true;
  }
  if (changed) translated.items = items;
  return changed;
}

export function buildSceneMetricUpdate(scene) {
  if (!scene || blocksConversion(scene)) return null;
  const conversion = distanceConverter(scene.grid?.units);
  if (!conversion) return null;

  return {
    "grid.distance": conversion.convert(scene.grid.distance),
    "grid.units": conversion.units
  };
}

function itemHasUnresolvedDimensions(item) {
  const system = item._source?.system ?? item.system;
  const activities = system?.activities;
  const objects = [system, ...(activities && typeof activities === "object" ? Object.values(activities) : [])];
  return objects.some(object => {
    const range = object?.range;
    const template = object?.target?.template;
    return (distanceConverter(range?.units) && convertRange(range) === range)
      || (distanceConverter(template?.units) && convertTemplate(template) === template);
  });
}

async function applyMetricUpdate(document, buildUpdate) {
  const updates = buildUpdate(document);
  if (!updates) return false;

  await document.update(updates);
  if (buildUpdate !== buildItemMetricUpdate || !itemHasUnresolvedDimensions(document)) {
    await document.setFlag("dnd5e-it-translation", "converted", true);
  }
  return true;
}

export function applyActorMetricConversion(actor) {
  return applyMetricUpdate(actor, buildActorMetricUpdate);
}

export function applyItemMetricConversion(item) {
  return applyMetricUpdate(item, buildItemMetricUpdate);
}

export function applySceneMetricConversion(scene) {
  return applyMetricUpdate(scene, buildSceneMetricUpdate);
}
