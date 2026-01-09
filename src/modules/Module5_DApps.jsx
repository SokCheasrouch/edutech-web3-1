import { AppWindow, Code, Users, Zap } from 'lucide-react'
import ConceptCard from '../components/ConceptCard'
import CodeExample from '../components/CodeExample'
import { useTranslation } from '../hooks/useTranslation'

function Module5_DApps({ onComplete, isCompleted }) {
  const { t } = useTranslation()

  const dappExample = `// Example: Connecting wallet in a dApp
import { ethers } from 'ethers';

async function connectWallet() {
  // Check if MetaMask is installed
  if (typeof window.ethereum !== 'undefined') {
    // Request account access
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });

    // Create provider
    const provider = new ethers.providers.Web3Provider(window.ethereum);

    // Get signer
    const signer = provider.getSigner();

    console.log('Connected:', accounts[0]);
    return { provider, signer, address: accounts[0] };
  } else {
    alert('Please install MetaMask!');
  }
}`

  return (
    <div className="module">
      <div className="module-header">
        <h1>{t('module5.title')}</h1>
        <p className="module-description">
          {t('module5.description')}
        </p>
      </div>

      <section className="section">
        <h2>{t('module5.whatAreDApps')}</h2>
        <p>
          <strong>{t('module5.whatAreDApps').replace('?', '')}</strong> {t('module5.whatAreDAppsText')}
        </p>
      </section>

      <section className="section">
        <h2>{t('module5.dAppArchitecture')}</h2>
        <div className="architecture-diagram">
          <div className="arch-layer">
            <h3>{t('module5.frontend')}</h3>
            <p>{t('module5.frontendDesc')}</p>
          </div>
          <div className="arch-arrow">↓</div>
          <div className="arch-layer">
            <h3>{t('module5.web3Library')}</h3>
            <p>{t('module5.web3LibraryDesc')}</p>
          </div>
          <div className="arch-arrow">↓</div>
          <div className="arch-layer">
            <h3>{t('module5.wallet')}</h3>
            <p>{t('module5.walletDesc')}</p>
          </div>
          <div className="arch-arrow">↓</div>
          <div className="arch-layer">
            <h3>{t('module5.blockchainNetwork')}</h3>
            <p>{t('module5.blockchainNetworkDesc')}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>{t('module5.keyFeatures')}</h2>
        <div className="concepts-grid">
          <ConceptCard
            icon={AppWindow}
            title={t('module5.openSource')}
            description={t('module5.openSourceDesc')}
          />
          <ConceptCard
            icon={Code}
            title={t('module5.smartContractBackend')}
            description={t('module5.smartContractBackendDesc')}
          />
          <ConceptCard
            icon={Users}
            title={t('module5.userOwnedData')}
            description={t('module5.userOwnedDataDesc')}
          />
          <ConceptCard
            icon={Zap}
            title={t('module5.tokenIntegration')}
            description={t('module5.tokenIntegrationDesc')}
          />
        </div>
      </section>

      <section className="section">
        <h2>{t('module5.popularCategories')}</h2>
        <div className="dapp-categories">
          <div className="category-card">
            <h3>💱 {t('module5.defi')}</h3>
            <p>{t('module5.defiDesc')}</p>
          </div>
          <div className="category-card">
            <h3>🎮 {t('module5.gaming')}</h3>
            <p>{t('module5.gamingDesc')}</p>
          </div>
          <div className="category-card">
            <h3>🎨 {t('module5.nftMarketplaces')}</h3>
            <p>{t('module5.nftMarketplacesDesc')}</p>
          </div>
          <div className="category-card">
            <h3>🌐 {t('module5.socialMedia')}</h3>
            <p>{t('module5.socialMediaDesc')}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>{t('module5.buildingDApp')}</h2>
        <p>{t('module5.buildingDAppDesc')}</p>
        <CodeExample code={dappExample} language="javascript" />
      </section>

      <section className="section">
        <h2>{t('module5.devStack')}</h2>
        <div className="tech-stack">
          <div className="stack-item">
            <strong>{t('module5.frontendTech')}</strong>
          </div>
          <div className="stack-item">
            <strong>{t('module5.web3Libs')}</strong>
          </div>
          <div className="stack-item">
            <strong>{t('module5.wallets')}</strong>
          </div>
          <div className="stack-item">
            <strong>{t('module5.blockchain')}</strong>
          </div>
          <div className="stack-item">
            <strong>{t('module5.devTools')}</strong>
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

export default Module5_DApps
