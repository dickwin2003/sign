import { json, type LoaderFunctionArgs, type MetaFunction } from "@remix-run/cloudflare";
import { useLoaderData, Link, useSearchParams } from "@remix-run/react";
import { getSign, type SignRecord } from "~/utils/signUtils";
import { createMetaTags } from "~/utils/meta";
import { getTranslations, getCurrentLanguage } from "~/utils/i18n";

export const meta: MetaFunction = () => {
  const t = getTranslations('zh'); // 默认使用中文
  return createMetaTags(
    t.result.signTitle,
    t.meta.homeDescription,
    t.meta.homeKeywords,
    t.ui.siteName,
    "/result"
  );
};

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const signNumber = url.searchParams.get("signNumber");
  const lang = getCurrentLanguage(url.searchParams);
  const t = getTranslations(lang);
  
  if (!signNumber) {
    throw new Response("Missing sign number", { status: 400 });
  }

  const sign = getSign(parseInt(signNumber, 10), lang);
  if (!sign) {
    throw new Response("Sign not found", { status: 404 });
  }

  return json({ sign, t });
}

export default function Result() {
  const { sign, t } = useLoaderData<typeof loader>();
  const [searchParams] = useSearchParams();
  const currentLang = getCurrentLanguage(searchParams);
  
  // 根据语言处理签詩格式
  const formatSignPoem = (poem: string, lang: string) => {
    if (lang === 'jp') {
      // 日文签詩用、分隔，分为两行显示
      const lines = poem.split('、').filter(line => line.trim());
      if (lines.length >= 2) {
        // 将前两句作为第一行，后面的作为第二行
        const firstLine = lines.slice(0, 2).join('、');
        const secondLine = lines.slice(2).join('、');
        return (
          <>
            {firstLine}<br />
            {secondLine}
          </>
        );
      } else {
        return poem;
      }
    } else {
      // 中文签詩用空格分隔，按原有逻辑处理
      const lines = poem.replace(/[，。]/g, '').split(' ').filter((line: string) => line.trim());
      if (lines.length >= 4) {
        const firstLine = `${lines[0]} ${lines[1]}`;
        const secondLine = `${lines[2]} ${lines[3]}`;
        return (
          <>
            {firstLine}<br />
            {secondLine}
          </>
        );
      } else {
        return poem;
      }
    }
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] bg-amber-50/30 py-3 px-4">
      {/* 签文标题 */}
      <div className="text-center mb-6">
        <div className="w-full bg-gradient-to-b from-yellow-50 to-amber-100/70 rounded-lg border-2 border-yellow-800/30 px-6 py-4">
          <div className="mb-2">
            <i className="fas fa-scroll text-yellow-800/90 text-2xl"></i>
          </div>
          <h1 className="text-xl font-bold text-yellow-900">{t.result.signTitle.replace('{number}', sign.no.toString())}</h1>
          <h2 className="text-lg font-medium text-yellow-800 mt-1">【{sign.qt}】</h2>
          <p className="text-base text-yellow-700 mt-1">{sign.jx}</p>
        </div>
      </div>

      {/* 签文内容 */}
      <div className="space-y-4">
        {/* 签诗 */}
        <div className="bg-gradient-to-b from-yellow-50 to-amber-50 rounded-lg border-2 border-yellow-900/20 p-4">
          <h2 className="text-base font-medium text-yellow-900 mb-3 flex items-center">
            <i className="fas fa-feather-alt mr-2"></i>
            {t.result.signPoem}
          </h2>
          <div className="bg-white/60 rounded-lg p-4 border border-yellow-900/10">
            <div className="text-yellow-900/90 text-sm text-center">
              {formatSignPoem(sign.qs, currentLang)}
            </div>
          </div>
        </div>

        {/* 解曰 */}
        <div className="bg-gradient-to-b from-yellow-50 to-amber-50 rounded-lg border-2 border-yellow-900/20 p-4">
          <h2 className="text-base font-medium text-yellow-900 mb-3 flex items-center">
            <i className="fas fa-book-open mr-2"></i>
            {t.result.interpretation}
          </h2>
          <div className="bg-white/60 rounded-lg p-4 border border-yellow-900/10">
            <p className="text-yellow-900/90 text-sm whitespace-pre-line leading-relaxed">
              {sign.jy}
            </p>
          </div>
        </div>

        {/* 仙机 */}
        <div className="bg-gradient-to-b from-yellow-50 to-amber-50 rounded-lg border-2 border-yellow-900/20 p-4">
          <h2 className="text-base font-medium text-yellow-900 mb-3 flex items-center">
            <i className="fas fa-star mr-2"></i>
            {t.result.detailedAnalysis}
          </h2>
          <div className="bg-white/60 rounded-lg p-4 border border-yellow-900/10">
            <div className="text-yellow-900/90 text-sm leading-relaxed">
              {(() => {
                // 使用正则表达式匹配"两个汉字+冒号"的模式
                const regex = /([\u4e00-\u9fa5]{2}[：:].*?)(?=[\u4e00-\u9fa5]{2}[：:]|$)/g;
                const matches = [...sign.xj.matchAll(regex)];
                
                // 找到第一个匹配的位置
                const firstMatch = sign.xj.match(/[\u4e00-\u9fa5]{2}[：:]/);
                const firstPart = firstMatch 
                  ? sign.xj.substring(0, firstMatch.index).trim()
                  : '';
                
                return (
                  <>
                    {firstPart && <div className="mb-4">{firstPart}</div>}
                    {matches.map((match, index) => (
                      <div key={index} className="mb-2 last:mb-0">
                        {match[0].trim()}
                      </div>
                    ))}
                  </>
                );
              })()}
            </div>
          </div>
        </div>

        {/* 典故 */}
        <div className="bg-gradient-to-b from-yellow-50 to-amber-50 rounded-lg border-2 border-yellow-900/20 p-4">
          <h2 className="text-base font-medium text-yellow-900 mb-3 flex items-center">
            <i className="fas fa-landmark mr-2"></i>
            {t.result.background}
          </h2>
          <div className="bg-white/60 rounded-lg p-4 border border-yellow-900/10">
            <p className="text-yellow-900/90 text-sm whitespace-pre-line leading-relaxed">
              {sign.dg}
            </p>
          </div>
        </div>
      </div>

      {/* 返回按钮 */}
      <div className="mt-6 mb-4">
        <Link
          to="/"
          className="block w-full py-3 px-4 text-yellow-900 text-base font-medium bg-gradient-to-r from-amber-200 to-yellow-200 rounded-lg shadow-md transition-all duration-300 hover:from-amber-300 hover:to-yellow-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-yellow-700 focus:ring-offset-2 focus:ring-offset-yellow-50 border border-yellow-900/20 text-center"
        >
          <i className="fas fa-home mr-2"></i>
          {t.result.backToHome}
        </Link>
      </div>
    </div>
  );
}