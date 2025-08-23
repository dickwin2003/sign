import { getTranslations, type LanguageCode } from "~/utils/i18n";

export function createWebsiteSchema(lang: LanguageCode = 'zh') {
  const t = getTranslations(lang);
  const langCode = lang === 'zh' ? 'zh-CN' : lang === 'tr' ? 'zh-HK' : 'ja';
  
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": t.title,
    "url": "https://pooclouds.uk",
    "description": t.meta.homeDescription,
    "inLanguage": langCode
  };
}

export function createOrganizationSchema(lang: LanguageCode = 'zh') {
  const t = getTranslations(lang);
  
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": t.title,
    "url": "https://pooclouds.uk",
    "logo": "https://pooclouds.uk/images/logo.png",
    "description": t.subtitle
  };
}

export function createBreadcrumbSchema(items: Array<{name: string, url: string}>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

export function createDivinationServiceSchema(lang: LanguageCode = 'zh') {
  const t = getTranslations(lang);
  const langCode = lang === 'zh' ? 'zh-CN' : lang === 'tr' ? 'zh-HK' : 'ja';
  
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${t.title}在线求签`,
    "provider": {
      "@type": "Organization",
      "name": t.title
    },
    "description": t.meta.homeDescription,
    "serviceType": lang === 'jp' ? "霊籤サービス" : "灵签服务",
    "areaServed": lang === 'jp' ? "全世界" : "全球",
    "availableLanguage": ["zh-HK", "zh-CN", "ja"]
  };
}
