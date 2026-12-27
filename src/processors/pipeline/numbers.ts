/** Find numbers to wrap in SSML, retaining their offsets in the original text. */
export function* numbersForSayAs(text: string) {
  const numbers = /\b\d+(?:[,.]\d+)*\b/g;
  let match;
  while ((match = numbers.exec(text)) !== null) {
    // Let the voice read the entire percentage or per-mille expression.
    // Check after matching so a decimal can't backtrack to a shorter number.
    if (/^\s*[%％‰]/.test(text.slice(numbers.lastIndex))) {
      continue;
    }
    yield match;
  }
}
