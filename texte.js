/* Eine Zeile pro Türchen: frei wählbare Kategorie | Text. */
window.AdventTexts = {
  parse(source) {
    const lines = source.replace(/^\uFEFF/, "").split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (lines.length !== 24) throw new Error(`saetze.txt enthält ${lines.length} statt 24 Einträge`);
    return lines.map((line, index) => {
      const separator = line.indexOf("|");
      const category = separator < 0 ? "" : line.slice(0, separator).trim();
      const text = separator < 0 ? "" : line.slice(separator + 1).trim();
      if (!category || !text) throw new Error(`Türchen ${index + 1}: Bitte Kategorie und Text mit | trennen`);
      return { category, text };
    });
  }
};
