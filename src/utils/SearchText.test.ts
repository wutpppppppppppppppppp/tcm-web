import { foldText, matchesQuery } from './SearchText';

describe('SearchText', () => {
  it('matches Thai loanwords whichever way they are spelled', () => {
    expect(matchesQuery(foldText('ผงกราไฟท์'), 'กราไฟต์')).toBe(true);
    expect(matchesQuery(foldText('เคมีเซรามิค'), 'เซรามิก')).toBe(true);
    expect(matchesQuery(foldText('แป้งทัลคัม'), 'เทลคัม')).toBe(true);
  });

  it('ignores case and word order', () => {
    expect(matchesQuery(foldText('Magnesium Oxide Powder'), 'oxide magnesium')).toBe(true);
  });

  it('needs every word to match', () => {
    expect(matchesQuery(foldText('Talcum Powder'), 'talcum foundry')).toBe(false);
  });

  it('matches everything when the query is blank', () => {
    expect(matchesQuery(foldText('Talcum Powder'), '  ')).toBe(true);
  });
});
