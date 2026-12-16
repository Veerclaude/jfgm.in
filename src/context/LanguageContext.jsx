import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  pick: (value) => (typeof value === 'string' ? value : value?.en ?? ''),
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  const pick = (value) => {
    if (typeof value === 'string') return value;
    if (!value) return '';
    return value[lang] ?? value.en ?? '';
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, pick }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
