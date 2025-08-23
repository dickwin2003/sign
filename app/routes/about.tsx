import Layout from "~/components/Layout";
import type { MetaFunction } from "@remix-run/cloudflare";
import { useSearchParams } from "@remix-run/react";
import { createMetaTags } from "~/utils/meta";
import { getCurrentLanguage, getTranslations } from "~/utils/i18n";

export const meta: MetaFunction = () => {
  const t = getTranslations('zh');
  
  return createMetaTags(
    t.meta.aboutTitle,
    t.meta.aboutDescription,
    t.meta.aboutKeywords,
    t.title,
    "/about"
  );
};

export default function About() {
  const [searchParams] = useSearchParams();
  const currentLang = getCurrentLanguage(searchParams);
  const t = getTranslations(currentLang);
  
  return (
    <Layout>
      <div className="min-h-[calc(100vh-6rem)] bg-amber-50/30 py-8 px-4">
        <div className="max-w-screen-md mx-auto">
          <div className="bg-gradient-to-b from-yellow-50 to-amber-50 rounded-lg border-2 border-yellow-900/20 p-6">
            <h1 className="text-2xl font-bold text-yellow-900 mb-6 text-center font-serif flex items-center justify-center gap-2">
              <span className="text-2xl">⛩️</span>
              {t.pages.about.title}
            </h1>
            <div className="prose prose-yellow max-w-none">
              <h2 className="text-xl font-bold text-yellow-900 mb-4">{t.pages.about.subtitle}</h2>
              <p className="mb-4 text-yellow-900/90">
                {t.pages.about.description}
              </p>
              
              <h3 className="text-lg font-bold text-yellow-900 mb-3">{t.pages.about.aboutDrawing}</h3>
              <p className="mb-4 text-yellow-900/90">
                {t.pages.about.drawingDesc}
              </p>

              <h3 className="text-lg font-bold text-yellow-900 mb-3">{t.pages.about.notes}</h3>
              <ul className="list-disc pl-5 mb-4 text-yellow-900/90">
                {t.pages.about.notesList.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>

              <h3 className="text-lg font-bold text-yellow-900 mb-3">{t.pages.about.contact}</h3>
              <p className="text-yellow-900/90">
                {t.pages.about.contactDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
