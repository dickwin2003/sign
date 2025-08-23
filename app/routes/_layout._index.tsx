import type { MetaFunction, LoaderFunctionArgs } from "@remix-run/cloudflare";
import { Form, useLoaderData, useSearchParams } from "@remix-run/react";
import { json } from "@remix-run/cloudflare";
import { getTranslations, getCurrentLanguage } from "~/utils/i18n";
import { createMetaTags } from "~/utils/meta";

export const meta: MetaFunction = () => {
  const t = getTranslations('zh'); // 默认使用中文
  return createMetaTags(
    t.meta.homeTitle,
    t.meta.homeDescription,
    t.meta.homeKeywords,
    t.ui.siteName,
    "/"
  );
};

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const lang = getCurrentLanguage(url.searchParams);
  const t = getTranslations(lang);
  return json({ t });
}

export default function Index() {
  const { t } = useLoaderData<typeof loader>();
  const [searchParams] = useSearchParams();
  const currentLang = getCurrentLanguage(searchParams);
  
  return (
    <div className="min-h-[calc(100vh-6rem)] flex flex-col justify-between bg-amber-50/30 py-3">
      {/* 殿堂标题 */}
      <div className="bg-gradient-to-b from-yellow-50 to-amber-100/70 rounded-lg border-2 border-yellow-800/30 px-4 py-3 mx-2 text-center">
        <div className="mb-2">
          <i className="fas fa-dharmachakra text-yellow-800/90 text-3xl"></i>
        </div>
        <h1 className="text-xl font-bold mb-1 text-yellow-900">{t.index.title}</h1>
        <p className="text-yellow-800/90 text-sm">{t.index.subtitle}</p>
      </div>

      {/* 求签表单 */}
      <div className="flex flex-col items-center justify-center py-3 px-2">
        <div className="w-full bg-gradient-to-b from-yellow-50 to-amber-50 rounded-lg border-2 border-yellow-900/20 p-4 shadow-[0_0_15px_rgba(217,119,6,0.1)]">
          <Form method="post" action={`/draw?lang=${currentLang}`} className="space-y-4">
            <div className="text-center space-y-3">
              <div className="inline-block p-3 bg-yellow-100/80 rounded-full border-2 border-yellow-900/20">
                <i className="fas fa-pray text-xl text-yellow-800"></i>
              </div>
              <h3 className="text-base font-medium text-yellow-900">{t.index.drawTitle}</h3>
              <p className="text-yellow-800/90 text-xs">{t.index.drawSubtitle}</p>
            </div>
            <button
              type="submit"
              className="w-full py-3 px-4 text-yellow-50 text-base font-medium bg-gradient-to-r from-yellow-800 to-yellow-700 rounded-lg shadow-md transition-all duration-300 hover:from-yellow-700 hover:to-yellow-600 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-yellow-700 focus:ring-offset-2 focus:ring-offset-yellow-50"
            >
              {t.index.startDraw}
            </button>
          </Form>
        </div>
      </div>

      {/* 求签步骤 */}
      <div className="px-4 py-3">
        <div className="bg-gradient-to-b from-yellow-50 to-amber-100/70 rounded-lg border-2 border-yellow-800/30 px-4 py-3">
          <h2 className="text-base font-medium text-yellow-900 mb-3 text-center">{t.index.stepsTitle}</h2>
          <div className="space-y-2">
            <div className="flex items-start space-x-3">
              <span className="bg-yellow-100 text-yellow-900 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">{t.index.stepOne}</span>
              <div className="text-sm text-yellow-900/90 flex-1">
                <p>{t.index.stepsIntro}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="bg-yellow-100 text-yellow-900 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">{t.index.stepTwo}</span>
              <div className="text-sm text-yellow-900/90 flex-1 space-y-1">
                <p>{t.index.reportData}</p>
                <ul className="list-disc list-inside pl-2 space-y-1">
                  <li>{t.index.fullName}</li>
                  <li>{t.index.gender}</li>
                  <li>{t.index.age}</li>
                  <li>{t.index.question}</li>
                </ul>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="bg-yellow-100 text-yellow-900 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">{t.index.stepThree}</span>
              <p className="text-sm text-yellow-900/90 flex-1">{t.index.finalStep}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 求签须知 */}
      <div className="px-4 py-3">
        <div className="bg-gradient-to-b from-yellow-50 to-amber-100/70 rounded-lg border-2 border-yellow-800/30 px-4 py-3">
          <h2 className="text-base font-medium text-yellow-900 mb-3 text-center">{t.index.requirementsTitle}</h2>
          <div className="space-y-2">
            <div className="flex items-start space-x-3">
              <i className="fas fa-circle text-[6px] text-yellow-800 mt-1.5"></i>
              <p className="text-sm text-yellow-900/90 flex-1">{t.index.req1}</p>
            </div>
            <div className="flex items-start space-x-3">
              <i className="fas fa-circle text-[6px] text-yellow-800 mt-1.5"></i>
              <p className="text-sm text-yellow-900/90 flex-1">{t.index.req2}</p>
            </div>
            <div className="flex items-start space-x-3">
              <i className="fas fa-circle text-[6px] text-yellow-800 mt-1.5"></i>
              <p className="text-sm text-yellow-900/90 flex-1">{t.index.req3}</p>
            </div>
            <div className="flex items-start space-x-3">
              <i className="fas fa-circle text-[6px] text-yellow-800 mt-1.5"></i>
              <p className="text-sm text-yellow-900/90 flex-1">{t.index.req4}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}