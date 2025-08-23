import { Link, useLocation, useSearchParams } from "@remix-run/react";
import { locales } from "~/i18n/locales";
import { getLanguageSwitchUrls, type Language } from "~/i18n/i18n";

interface LanguageSwitcherProps {
  currentLanguage: Language;
  className?: string;
  buttonClassName?: string;
  activeClassName?: string;
  inactiveClassName?: string;
}

export default function LanguageSwitcher({
  currentLanguage,
  className = "flex items-center space-x-2",
  buttonClassName = "px-3 py-1 rounded-full text-xs font-medium transition-colors",
  activeClassName = "bg-yellow-800 text-yellow-50",
  inactiveClassName = "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
}: LanguageSwitcherProps) {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  
  const languageUrls = getLanguageSwitchUrls(location.pathname, searchParams);

  return (
    <div className={className}>
      {locales.map((locale) => (
        <Link
          key={locale.code}
          to={languageUrls[locale.code as Language]}
          className={`${buttonClassName} ${
            currentLanguage === locale.code 
              ? activeClassName 
              : inactiveClassName
          }`}
        >
          {locale.display}
        </Link>
      ))}
    </div>
  );
}