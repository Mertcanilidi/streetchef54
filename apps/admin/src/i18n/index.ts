import en from './en.json';
import tr from './tr.json';

type Language = 'en' | 'tr';

const translations: Record<Language, typeof en> = { en, tr };

// Default language - can be changed to use localStorage or context
let currentLanguage: Language = 'tr';

export const setLanguage = (lang: Language) => {
    currentLanguage = lang;
};

export const getLanguage = (): Language => currentLanguage;

export const t = (key: string): string => {
    const keys = key.split('.');
    let value: unknown = translations[currentLanguage];

    for (const k of keys) {
        if (value && typeof value === 'object' && k in value) {
            value = (value as Record<string, unknown>)[k];
        } else {
            return key; // Return key if translation not found
        }
    }

    return typeof value === 'string' ? value : key;
};

export default { t, setLanguage, getLanguage };
