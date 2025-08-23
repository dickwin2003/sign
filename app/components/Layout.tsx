import { Link, useLocation, useSearchParams } from "@remix-run/react";
import { useState } from "react";
import { getCurrentLanguage, getTranslations, type LanguageCode } from "~/utils/i18n";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const currentLang = getCurrentLanguage(searchParams);
  const t = getTranslations(currentLang);
  const isHomePage = location.pathname === "/";
  
  // 构建包含当前查询参数的完整路径
  const buildLanguageUrl = (lang: string) => {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set('lang', lang);
    return `${location.pathname}?${newSearchParams.toString()}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50/30 to-yellow-100/30 relative">
      {/* Traditional Pattern Background */}
      <div className="absolute inset-0 bg-[url('/images/chinese-pattern.svg')] opacity-5 fixed"></div>
      
      {/* Sacred Header */}
      <header className="bg-gradient-to-b from-red-900 to-red-800 shadow-sm border-b border-red-700 relative">
        <div className="absolute inset-0 bg-[url('/images/chinese-pattern.svg')] opacity-10"></div>
        <nav className="max-w-screen-md mx-auto px-3 py-2 relative">
          <div className="flex justify-between items-center">
            {/* 左侧：网站图标/Logo */}
            <div className="flex items-center">
              {!isHomePage ? (
                <Link 
                  to={`/?lang=${currentLang}`} 
                  className="flex items-center text-yellow-50 hover:text-yellow-100 transition-colors duration-300"
                >
                  <i className="fas fa-peace text-2xl text-yellow-200/90"></i>
                </Link>
              ) : (
                <div className="flex items-center">
                  <i className="fas fa-peace text-2xl text-yellow-200/90"></i>
                </div>
              )}
            </div>

            {/* 中间：语言切换器 - 桌面端和移动端都显示 */}
            <div className="flex items-center">
              <div className="flex items-center space-x-2 md:space-x-3 bg-yellow-50/95 px-3 md:px-5 py-2 md:py-3 rounded-full border-2 border-yellow-300 shadow-sm">
                <a 
                  href={buildLanguageUrl('zh')} 
                  className={`px-3 md:px-4 py-2 md:py-2.5 rounded-full text-sm md:text-base font-bold transition-all duration-200 ${
                    currentLang === 'zh' 
                      ? 'bg-yellow-600 text-white shadow-md' 
                      : 'text-yellow-800 hover:bg-yellow-200 hover:shadow-sm'
                  }`}
                  title={t.ui.switchToChinese}
                >
                  中文
                </a>
                <span className="text-yellow-600 text-lg md:text-xl font-bold">|</span>
                <a 
                  href={buildLanguageUrl('jp')} 
                  className={`px-3 md:px-4 py-2 md:py-2.5 rounded-full text-sm md:text-base font-bold transition-all duration-200 ${
                    currentLang === 'jp' 
                      ? 'bg-yellow-600 text-white shadow-md' 
                      : 'text-yellow-800 hover:bg-yellow-200 hover:shadow-sm'
                  }`}
                  title={t.ui.switchToJapanese}
                >
                  日文
                </a>
              </div>
            </div>

            {/* 右侧：汉堡菜单按钮 */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-yellow-50 hover:text-yellow-100 transition-colors duration-300"
              aria-label={t.ui.openMenu}
            >
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-lg`}></i>
            </button>
          </div>

          {/* Mobile Navigation Menu */}
          <div 
            className={`${isMenuOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'} 
            md:hidden overflow-hidden transition-all duration-300 ease-in-out mt-2`}
          >
            <div className="border-t border-red-700/50 pt-2 space-y-2">
              <Link 
                to={`/fortune?lang=${currentLang}`} 
                className="flex items-center py-1.5 text-yellow-50 hover:text-yellow-100 transition-colors duration-300 text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                <i className="fas fa-pray w-5 text-yellow-200/90"></i>
                <span className="ml-1">{t.nav.fortune}</span>
              </Link>
              <Link 
                to={`/blog?lang=${currentLang}`} 
                className="flex items-center py-1.5 text-yellow-50 hover:text-yellow-100 transition-colors duration-300 text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                <i className="fas fa-scroll w-5 text-yellow-200/90"></i>
                <span className="ml-1">{t.nav.blog}</span>
              </Link>
              <Link 
                to={`/about?lang=${currentLang}`} 
                className="flex items-center py-1.5 text-yellow-50 hover:text-yellow-100 transition-colors duration-300 text-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                <i className="fas fa-info-circle w-5 text-yellow-200/90"></i>
                <span className="ml-1">{t.nav.about}</span>
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Sacred Content */}
      <main className="flex-grow relative">
        {children}
      </main>

      {/* Sacred Footer */}
      <footer className="bg-gradient-to-b from-red-800 to-red-900 text-yellow-50 border-t border-red-700 relative mt-auto">
        <div className="absolute inset-0 bg-[url('/images/chinese-pattern.svg')] opacity-10"></div>
        <div className="max-w-screen-md mx-auto px-3 py-4 relative">
          <div className="text-center">
            <div className="flex justify-center space-x-6 mb-3">
              <a 
                href="https://x.com/dickwin2003" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-200/80 hover:text-yellow-100 transition-colors duration-300"
                aria-label="Twitter"
              >
                <i className="fab fa-twitter text-lg"></i>
              </a>
              <a 
                href="https://www.youtube.com/@川香回锅肉" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-200/80 hover:text-yellow-100 transition-colors duration-300"
                aria-label="YouTube"
              >
                <i className="fab fa-youtube text-lg"></i>
              </a>
              <a 
                href="https://www.facebook.com/dick.win.7" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-200/80 hover:text-yellow-100 transition-colors duration-300"
                aria-label="Facebook"
              >
                <i className="fab fa-facebook text-lg"></i>
              </a>
            </div>
            <div className="text-yellow-200/80 space-y-1">
              <p className="text-sm font-medium font-serif">{t.title}</p>
              <p className="text-xs tracking-wider">{t.subtitle}</p>
              <p className="text-xs opacity-80">{t.footer.copyright}</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
