import Layout from "~/components/Layout";
import { json, type LoaderFunctionArgs } from "@remix-run/cloudflare";
import { useLoaderData, useSearchParams } from "@remix-run/react";
import { getAllSigns } from "~/utils/signUtils";
import type { MetaFunction } from "@remix-run/cloudflare";
import { createMetaTags } from "~/utils/meta";
import type { SignRecord } from "~/utils/signUtils";
import { getCurrentLanguage, getTranslations } from "~/utils/i18n";

export const meta: MetaFunction = () => {
  const t = getTranslations('zh');
  
  return createMetaTags(
    t.meta.blogTitle,
    t.meta.blogDescription,
    t.meta.blogKeywords,
    t.title,
    "/blog"
  );
};

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const lang = getCurrentLanguage(url.searchParams);
  const signs = getAllSigns(lang);
  return json({ signs });
}

export default function Blog() {
  const { signs } = useLoaderData<typeof loader>();
  const [searchParams] = useSearchParams();
  const currentLang = getCurrentLanguage(searchParams);
  const t = getTranslations(currentLang);

  return (
    <Layout>
      <div className="min-h-[calc(100vh-6rem)] bg-amber-50/30 py-8 px-4">
        <div className="max-w-screen-md mx-auto">
          <div className="bg-gradient-to-b from-yellow-50 to-amber-50 rounded-lg border-2 border-yellow-900/20 p-6">
            <h1 className="text-2xl font-bold text-yellow-900 mb-6 text-center font-serif flex items-center justify-center gap-2">
              <span className="text-2xl">📜</span>
              {t.pages.blog.title}
            </h1>
            <div className="space-y-4">
              {signs.map((sign) => (
                <div 
                  key={sign.no}
                  className="bg-white/60 rounded-lg p-4 border border-yellow-900/10 hover:bg-white/80 transition-colors duration-300"
                >
                  <h2 className="text-lg font-medium text-yellow-900 mb-2">
                    {t.pages.blog.signNumber.replace('{no}', sign.no.toString()).replace('{title}', sign.qt)}
                  </h2>
                  <p className="text-yellow-900/90 text-sm">{sign.jx}</p>
                  <p className="text-gray-800 text-sm whitespace-pre-line">{sign.qs}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
