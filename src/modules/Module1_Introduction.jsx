import { Globe, Lock, Users, Zap } from 'lucide-react'
import ConceptCard from '../components/ConceptCard'
import { useTranslation } from '../hooks/useTranslation'

function Module1_Introduction({ onComplete, isCompleted }) {
  const { t } = useTranslation()

  return (
    <div className="module">
      <div className="module-header">
        <h1>{t('module1.title')}</h1>
        <p className="module-description">
          {t('module1.description')}
        </p>
      </div>

      <section className="section">
        <h2>{t('module1.whatIsWeb3')}</h2>
        <p>
          {t('module1.whatIsWeb3Text')}
        </p>
      </section>

      <section className="section">
        <h2>{t('module1.keyConcepts')}</h2>
        <div className="concepts-grid">
          <ConceptCard
            icon={Globe}
            title={t('module1.decentralization')}
            description={t('module1.decentralizationDesc')}
          />
          <ConceptCard
            icon={Lock}
            title={t('module1.blockchainBased')}
            description={t('module1.blockchainBasedDesc')}
          />
          <ConceptCard
            icon={Users}
            title={t('module1.userOwnership')}
            description={t('module1.userOwnershipDesc')}
          />
          <ConceptCard
            icon={Zap}
            title={t('module1.permissionless')}
            description={t('module1.permissionlessDesc')}
          />
        </div>
      </section>

      <section className="section">
        <h2>{t('module1.timeline')}</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker">1.0</div>
            <div className="timeline-content">
              <h3>{t('module1.web1')}</h3>
              <p>{t('module1.web1Desc')}</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker">2.0</div>
            <div className="timeline-content">
              <h3>{t('module1.web2')}</h3>
              <p>{t('module1.web2Desc')}</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker">3.0</div>
            <div className="timeline-content">
              <h3>{t('module1.web3')}</h3>
              <p>{t('module1.web3Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>{t('module1.whyMatters')}</h2>
        <ul className="benefits-list">
          <li>✅ <strong>{t('module1.privacy')}</strong></li>
          <li>✅ <strong>{t('module1.security')}</strong></li>
          <li>✅ <strong>{t('module1.transparency')}</strong></li>
          <li>✅ <strong>{t('module1.noMiddlemen')}</strong></li>
          <li>✅ <strong>{t('module1.globalAccess')}</strong></li>
        </ul>
      </section>

      {!isCompleted && (
        <button className="complete-btn" onClick={onComplete}>
          {t('common.complete')}
        </button>
      )}
    </div>
  )
}

export default Module1_Introduction
