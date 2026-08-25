import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from '../translations';
import { LanguageCode } from '../models/types';

describe('i18n Multi-Language Translation Unit Tests', () => {
  const expectedLanguages: LanguageCode[] = ['en', 'hi', 'or', 'pa', 'kn', 'ta', 'te'];

  it('supports all 7 priority Indian languages with native script names', () => {
    const codes = SUPPORTED_LANGUAGES.map((l) => l.code);
    expectedLanguages.forEach((lang) => {
      assert.equal(codes.includes(lang), true, `Language ${lang} should be present in SUPPORTED_LANGUAGES`);
    });
    assert.equal(SUPPORTED_LANGUAGES.length, 7);
  });

  it('contains essential translation keys across all 7 languages', () => {
    const requiredKeys = [
      'welcome.title',
      'welcome.tagline',
      'welcome.chooseLanguage',
      'auth.phoneTitle',
      'auth.otpTitle',
      'location.title',
      'location.confirmTitle',
      'home.title',
      'details.title',
      'providers.title',
      'booking.confirmTitle',
      'profile.title'
    ];

    expectedLanguages.forEach((lang) => {
      const dict = TRANSLATIONS[lang];
      assert.ok(dict, `Translation dictionary for ${lang} must exist`);

      requiredKeys.forEach((key) => {
        assert.ok(dict[key], `Missing translation key "${key}" for language "${lang}"`);
        assert.ok(dict[key].length > 0, `Empty string for key "${key}" in language "${lang}"`);
      });
    });
  });
});
