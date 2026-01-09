import { Code2, Languages, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { useTranslation } from '../hooks/useTranslation'

function Header({ onMenuToggle, isMenuOpen }) {
  const { toggleLanguage, language } = useLanguage()
  const { t } = useTranslation()

  return (
    <header className="header">
      <div className="header-content">
        <button className="menu-toggle" onClick={onMenuToggle} aria-label="Toggle menu">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <Code2 className="logo-icon" />
        <h1>{t('header.title')}</h1>
        <span className="subtitle">{t('header.subtitle')}</span>
        <button className="language-toggle" onClick={toggleLanguage} title="Switch Language" aria-label="Switch Language">
          <Languages size={20} />
          <span className="language-text">{language === 'km' ? 'EN' : 'ខ្មែរ'}</span>
        </button>
      </div>
    </header>
  )
}

export default Header
