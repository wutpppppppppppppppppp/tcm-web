/**
 * Prepares text for comparison. Thai loanwords are spelled several ways
 * (กราไฟท์/กราไฟต์, เซรามิค/เซรามิก), so silent letters and the short-vowel mark
 * are dropped and the final ค/ก folded together.
 */
export const foldText = (text: string) =>
  text
    .toLowerCase()
    .replace(/[\u0E01-\u0E2E]์|็/g, '')
    .replace(/ิค/g, 'ิก')
    .replace(/เทลคัม/g, 'ทัลคัม');

/** Whether already folded text contains every word of the query, in any order. */
export const matchesQuery = (foldedText: string, query: string) =>
  foldText(query).split(/\s+/).every(word => foldedText.includes(word));
