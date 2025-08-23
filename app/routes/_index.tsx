import type { MetaFunction } from "@remix-run/cloudflare";
import { useSearchParams } from "@remix-run/react";
import { createMetaTags } from "~/utils/meta";
import Layout from "~/components/Layout";
import { getCurrentLanguage, getTranslations } from "~/utils/i18n";

export const meta: MetaFunction = () => {
  // 默认使用中文，也可以根据需要动态获取语言
  const t = getTranslations('zh');
  
  return createMetaTags(
    t.meta.homeTitle,
    t.meta.homeDescription,
    t.meta.homeKeywords,
    t.title,
    "/"
  );
};

export default function Index() {
  const [searchParams] = useSearchParams();
  const currentLang = getCurrentLanguage(searchParams);
  const t = getTranslations(currentLang);
  
  return (
    <Layout>
      <div className="min-h-[calc(100vh-6rem)] flex items-center justify-center bg-amber-50/30">
        <div className="text-center px-4 py-8 w-full max-w-screen-md mx-auto">
            {/* 主标题 */}
            <h1 className="text-4xl font-bold text-yellow-900 mb-4 font-serif">
              {t.title}
            </h1>
            <p className="text-yellow-900/80 mb-8">
              {t.subtitle}
            </p>

            {/* 求签按钮 */}
            <a href={`/fortune?lang=${currentLang}`}>
              <button
                type="button"
                className="bg-gradient-to-r from-yellow-800 to-yellow-700 text-yellow-50 px-8 py-4 rounded-lg shadow-lg hover:from-yellow-700 hover:to-yellow-600 transition-all duration-300 font-medium text-lg focus:outline-none focus:ring-2 focus:ring-yellow-700 focus:ring-offset-2 focus:ring-offset-yellow-50"
              >
                <i className="fas fa-pray mr-2"></i>
                {t.drawButton}
              </button>
            </a>

            {/* 求签步骤说明 */}
            <div className="mt-12 mb-8 max-w-xl mx-auto bg-white/60 rounded-lg p-6 border border-yellow-900/10">
              <h2 className="text-xl font-bold text-yellow-900 mb-4 flex items-center gap-2">
                <i className="fas fa-list-ol text-yellow-800"></i>
                {t.stepsTitle}
              </h2>
              <p className="text-yellow-900/90 mb-4">
                {t.stepsIntro}
              </p>
              <ul className="list-none space-y-3 text-yellow-900/80">
                <li className="flex items-start gap-3">
                  <span className="bg-yellow-100 rounded-full w-6 h-6 flex items-center justify-center text-sm text-yellow-800 flex-shrink-0 mt-0.5">1</span>
                  <span>{t.step1}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-yellow-100 rounded-full w-6 h-6 flex items-center justify-center text-sm text-yellow-800 flex-shrink-0 mt-0.5">2</span>
                  <span>{t.step2}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-yellow-100 rounded-full w-6 h-6 flex items-center justify-center text-sm text-yellow-800 flex-shrink-0 mt-0.5">3</span>
                  <span>{t.step3}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-yellow-100 rounded-full w-6 h-6 flex items-center justify-center text-sm text-yellow-800 flex-shrink-0 mt-0.5">4</span>
                  <span>{t.step4}</span>
                </li>
              </ul>
            </div>

            {/* 功能介绍 */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
              <div className="bg-white/60 rounded-lg p-6 border border-yellow-900/10">
                <i className="fas fa-scroll text-3xl text-yellow-800 mb-4"></i>
                <h2 className="text-lg font-bold text-yellow-900 mb-2">{t.features.classics}</h2>
                <p className="text-yellow-900/80 text-sm">
                  {t.features.classicsDesc}
                </p>
              </div>
              <div className="bg-white/60 rounded-lg p-6 border border-yellow-900/10">
                <i className="fas fa-hand-holding-heart text-3xl text-yellow-800 mb-4"></i>
                <h2 className="text-lg font-bold text-yellow-900 mb-2">{t.features.guidance}</h2>
                <p className="text-yellow-900/80 text-sm">
                  {t.features.guidanceDesc}
                </p>
              </div>
              <div className="bg-white/60 rounded-lg p-6 border border-yellow-900/10">
                <i className="fas fa-book-open text-3xl text-yellow-800 mb-4"></i>
                <h2 className="text-lg font-bold text-yellow-900 mb-2">{t.features.interpretation}</h2>
                <p className="text-yellow-900/80 text-sm">
                  {t.features.interpretationDesc}
                </p>
              </div>
            </div>

            {/* 求簽須知 */}
            <div className="mt-12 max-w-xl mx-auto bg-white/60 rounded-lg p-6 border border-yellow-900/10">
              <h2 className="text-xl font-bold text-yellow-900 mb-4 flex items-center gap-2">
                <i className="fas fa-exclamation-triangle text-yellow-800"></i>
                {t.requirements.title}
              </h2>
              <ul className="list-none space-y-3 text-yellow-900/80">
                <li className="flex items-start gap-3">
                  <span className="bg-red-100 rounded-full w-6 h-6 flex items-center justify-center text-sm text-red-800 flex-shrink-0 mt-0.5">1</span>
                  <span>{t.requirements.item1}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-red-100 rounded-full w-6 h-6 flex items-center justify-center text-sm text-red-800 flex-shrink-0 mt-0.5">2</span>
                  <span>{t.requirements.item2}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-red-100 rounded-full w-6 h-6 flex items-center justify-center text-sm text-red-800 flex-shrink-0 mt-0.5">3</span>
                  <span>{t.requirements.item3}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-red-100 rounded-full w-6 h-6 flex items-center justify-center text-sm text-red-800 flex-shrink-0 mt-0.5">4</span>
                  <span>{t.requirements.item4}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
