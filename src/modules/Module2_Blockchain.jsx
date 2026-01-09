import { Link, Database, Shield, Network } from 'lucide-react'
import ConceptCard from '../components/ConceptCard'
import { useTranslation } from '../hooks/useTranslation'

function Module2_Blockchain({ onComplete, isCompleted }) {
  const { t } = useTranslation()

  return (
    <div className="module">
      <div className="module-header">
        <h1>{t('module2.title')}</h1>
        <p className="module-description">
          {t('module2.description')}
        </p>
      </div>

      <section className="section">
        <h2>{t('module2.whatIsBlockchain')}</h2>
        <p>
          {t('module2.whatIsBlockchainText')}
        </p>
        <div className="visual-explanation">
          <div className="blockchain-visual">
            <div className="block">Block 1<br />Hash: abc123</div>
            <Link className="link-arrow" />
            <div className="block">Block 2<br />Hash: def456</div>
            <Link className="link-arrow" />
            <div className="block">Block 3<br />Hash: ghi789</div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>{t('module2.keyComponents')}</h2>
        <div className="concepts-grid">
          <ConceptCard
            icon={Database}
            title={t('module2.blocks')}
            description={t('module2.blocksDesc')}
          />
          <ConceptCard
            icon={Link}
            title={t('module2.chain')}
            description={t('module2.chainDesc')}
          />
          <ConceptCard
            icon={Network}
            title={t('module2.distributedNetwork')}
            description={t('module2.distributedNetworkDesc')}
          />
          <ConceptCard
            icon={Shield}
            title={t('module2.consensus')}
            description={t('module2.consensusDesc')}
          />
        </div>
      </section>

      <section className="section">
        <h2>{t('module2.howWorks')}</h2>
        <ol className="steps-list">
          <li>
            <strong>{t('module2.step1')}</strong>
          </li>
          <li>
            <strong>{t('module2.step2')}</strong>
          </li>
          <li>
            <strong>{t('module2.step3')}</strong>
          </li>
          <li>
            <strong>{t('module2.step4')}</strong>
          </li>
          <li>
            <strong>{t('module2.step5')}</strong>
          </li>
          <li>
            <strong>{t('module2.step6')}</strong>
          </li>
        </ol>
      </section>

      <section className="section">
        <h2>{t('module2.properties')}</h2>
        <div className="properties-grid">
          <div className="property-card">
            <h3>🔒 {t('module2.immutability')}</h3>
            <p>{t('module2.immutabilityDesc')}</p>
          </div>
          <div className="property-card">
            <h3>👁️ {t('module2.transparency')}</h3>
            <p>{t('module2.transparencyDesc')}</p>
          </div>
          <div className="property-card">
            <h3>🌐 {t('module2.decentralization')}</h3>
            <p>{t('module2.decentralizationDesc')}</p>
          </div>
          <div className="property-card">
            <h3>🔐 {t('module2.security')}</h3>
            <p>{t('module2.securityDesc')}</p>
          </div>
        </div>
      </section>

      {!isCompleted && (
        <button className="complete-btn" onClick={onComplete}>
          {t('common.complete')}
        </button>
      )}
    </div>
  )
}

export default Module2_Blockchain
