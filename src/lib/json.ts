/**
 * Pure helpers shared by the server render and the browser (no Astro imports here).
 */

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** JSON.stringify with 2-space indent, but arrays of plain values stay on one line. */
export function formatJson(value: unknown): string {
  const pretty = JSON.stringify(value, null, 2);
  return pretty.replace(/\[\n\s*((?:"(?:[^"\\]|\\.)*"|-?\d[\d.]*|true|false|null)(?:,\n\s*(?:"(?:[^"\\]|\\.)*"|-?\d[\d.]*|true|false|null))*)\n\s*\]/g, (_match, items: string) =>
    `[${items.split(/,\n\s*/).join(', ')}]`,
  );
}

const token = /("(?:[^"\\]|\\.)*")(\s*:)?|\b(true|false|null)\b|(-?\b\d+(?:\.\d+)?\b)/g;

/** Formats a value as JSON and returns one syntax-highlighted HTML string per line. */
export function highlightJsonLines(value: unknown): string[] {
  return formatJson(value)
    .split('\n')
    .map((line) =>
      escapeHtml(line).replace(token, (match, str, colon, literal, num) => {
        if (str) {
          return colon ? `<span class="k">${str}</span><span class="p">${colon}</span>` : `<span class="s">${str}</span>`;
        }
        if (literal) {
          return `<span class="b">${literal}</span>`;
        }
        return num ? `<span class="n">${num}</span>` : match;
      }),
    );
}
