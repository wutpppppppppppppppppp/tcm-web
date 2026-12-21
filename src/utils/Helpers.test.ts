import { routing } from '@/libs/i18nNavigation';
import { getI18nPath } from './Helpers';

describe('Helpers', () => {
  describe('getI18nPath function', () => {
    it('should not change the path for default language', () => {
      const url = '/random-url';
      const locale = routing.defaultLocale;

      expect(getI18nPath(url, locale)).toBe(url);
    });

    it('should prepend the locale to the path for non-default language', () => {
      const url = '/random-url';
      const locale = 'fr';

      expect(getI18nPath(url, locale)).toMatch(/^\/fr/);
    });

    it('should not add a trailing slash to the home page of a non-default language', () => {
      expect(getI18nPath('/', 'en')).toBe('/en');
      expect(getI18nPath('/', routing.defaultLocale)).toBe('/');
    });
  });
});
