import { FileText, Code, Zap, CheckCircle } from 'lucide-react'
import ConceptCard from '../components/ConceptCard'
import CodeExample from '../components/CodeExample'
import { useTranslation } from '../hooks/useTranslation'

function Module3_SmartContracts({ onComplete, isCompleted }) {
  const { t } = useTranslation()

  const solidityExample = `// Simple Smart Contract Example
pragma solidity ^0.8.0;

contract SimpleStorage {
    uint256 private storedValue;

    // Store a value
    function set(uint256 x) public {
        storedValue = x;
    }

    // Retrieve the stored value
    function get() public view returns (uint256) {
        return storedValue;
    }
}`

  return (
    <div className="module">
      <div className="module-header">
        <h1>{t('module3.title')}</h1>
        <p className="module-description">
          {t('module3.description')}
        </p>
      </div>

      <section className="section">
        <h2>{t('module3.whatAreSmartContracts')}</h2>
        <p>
          <strong>{t('module3.whatAreSmartContracts').replace('?', '')}</strong> {t('module3.whatAreSmartContractsText')}
        </p>
      </section>

      <section className="section">
        <h2>{t('module3.keyFeatures')}</h2>
        <div className="concepts-grid">
          <ConceptCard
            icon={FileText}
            title={t('module3.selfExecuting')}
            description={t('module3.selfExecutingDesc')}
          />
          <ConceptCard
            icon={Code}
            title={t('module3.codeBased')}
            description={t('module3.codeBasedDesc')}
          />
          <ConceptCard
            icon={Zap}
            title={t('module3.trustless')}
            description={t('module3.trustlessDesc')}
          />
          <ConceptCard
            icon={CheckCircle}
            title={t('module3.immutable')}
            description={t('module3.immutableDesc')}
          />
        </div>
      </section>

      <section className="section">
        <h2>{t('module3.howSmartContractsWork')}</h2>
        <div className="workflow">
          <div className="workflow-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>{t('module3.step1').split(':')[0].trim()}</h3>
              <p>{t('module3.step1').split(':').slice(1).join(':').trim()}</p>
            </div>
          </div>
          <div className="workflow-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>{t('module3.step2').split(':')[0].trim()}</h3>
              <p>{t('module3.step2').split(':').slice(1).join(':').trim()}</p>
            </div>
          </div>
          <div className="workflow-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>{t('module3.step3').split(':')[0].trim()}</h3>
              <p>{t('module3.step3').split(':').slice(1).join(':').trim()}</p>
            </div>
          </div>
          <div className="workflow-step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h3>{t('module3.step4').split(':')[0].trim()}</h3>
              <p>{t('module3.step4').split(':').slice(1).join(':').trim()}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>{t('module3.example')}</h2>
        <p>{t('module3.exampleDesc')}</p>
        <CodeExample code={solidityExample} language="solidity" />
        <div className="code-explanation">
          <h4>{t('module3.exampleExplanation')}</h4>
          <ul>
            <li><code>SimpleStorage</code> - {t('module3.examplePoint1')}</li>
            <li><code>storedValue</code> - {t('module3.examplePoint2')}</li>
            <li><code>set()</code> - {t('module3.examplePoint3')}</li>
            <li><code>get()</code> - {t('module3.examplePoint4')}</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>{t('module3.useCases')}</h2>
        <div className="use-cases">
          <div className="use-case-card">
            <h3>💰 {t('module3.defi')}</h3>
            <p>{t('module3.defiDesc')}</p>
          </div>
          <div className="use-case-card">
            <h3>🎨 {t('module3.nfts')}</h3>
            <p>{t('module3.nftsDesc')}</p>
          </div>
          <div className="use-case-card">
            <h3>🗳️ {t('module3.voting')}</h3>
            <p>{t('module3.votingDesc')}</p>
          </div>
          <div className="use-case-card">
            <h3>📋 {t('module3.supplyChain')}</h3>
            <p>{t('module3.supplyChainDesc')}</p>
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

export default Module3_SmartContracts
