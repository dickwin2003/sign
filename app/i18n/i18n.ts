import { translations, locales, type Translations, type Locale } from './locales';

export type Language = 'zh' | 'tr' | 'jp';

export function getTranslations(language: Language): Translations {
  return translations[language] || translations.zh;
}

export function getLocale(language: Language): Locale {
  return locales.find(locale => locale.code === language) || locales[0];
}

export function isValidLanguage(language: string): language is Language {
  return ['zh', 'tr', 'jp'].includes(language);
}

export function getLanguageFromUrl(url: URL): Language {
  const langParam = url.searchParams.get('language');
  return isValidLanguage(langParam) ? langParam : 'zh';
}

// 生成带语言参数的URL
export function createLanguageUrl(path: string, language: Language, searchParams?: URLSearchParams): string {
  const url = new URL(path, 'http://localhost');
  
  // 保留现有的搜索参数
  if (searchParams) {
    for (const [key, value] of searchParams) {
      if (key !== 'language') {
        url.searchParams.set(key, value);
      }
    }
  }
  
  // 设置语言参数
  url.searchParams.set('language', language);
  
  return `${url.pathname}${url.search}`;
}