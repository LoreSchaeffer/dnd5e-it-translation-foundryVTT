export function translateJournalPageText(value, translation) {
  if (typeof translation === "string") return translation;
  if (typeof translation?.content === "string") return translation.content;
  return value;
}

export const journalPageMapping = {
  JournalEntryPage: {
    text: { path: "text.content", converter: "italianJournalPageText" },
    system: {
      path: "system",
      converter: "structured",
      cardinality: "one",
      mapping: {
        tooltip: "tooltip",
        subclassHeader: "subclassHeader",
        description: {
          path: "description",
          converter: "structured",
          cardinality: "one",
          mapping: { value: "value", subclass: "subclass" }
        }
      }
    }
  }
};
