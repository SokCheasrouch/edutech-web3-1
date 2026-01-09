import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations/translations'

export const useTranslation = () => {
  const { language } = useLanguage()

  const t = (key) => {
    const keys = key.split('.')
    let value = translations[language]

    for (const k of keys) {
      value = value?.[k]
      if (value === undefined) {
        console.warn(`Translation missing for key: ${key} in language: ${language}`)
        return key
      }
    }

    return value
  }

  return { t, language }
}
