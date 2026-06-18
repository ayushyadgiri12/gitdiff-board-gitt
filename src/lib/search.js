import _ from "lodash";

/* =========================================================================
   h. Advanced Code Search: regex search across every file's content.
   ========================================================================= */
export function searchAll(contents, query, useRegex) {
  if (!query) return [];
  let re;
  try {
    re = useRegex ? new RegExp(query, "gi") : new RegExp(_.escapeRegExp(query), "gi");
  } catch {
    return "invalid";
  }
  const hits = [];
  Object.entries(contents).forEach(([fileId, text]) => {
    text.split("\n").forEach((line, i) => {
      re.lastIndex = 0;
      if (re.test(line)) hits.push({ fileId, line: i + 1, text: line.trim() });
    });
  });
  return hits;
}
