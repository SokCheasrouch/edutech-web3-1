import { Wallet, Network, Shield, Globe } from 'lucide-react'
import ConceptCard from '../components/ConceptCard'
import CodeExample from '../components/CodeExample'
import { useTranslation } from '../hooks/useTranslation'

function Module4_Web3({ onComplete, isCompleted }) {
  const { t } = useTranslation()

  const web3Example = `// Connecting to Ethereum using Web3.js
import Web3 from 'web3';

// Connect to Ethereum network
const web3 = new Web3('https://mainnet.infura.io/v3/YOUR_PROJECT_ID');

// Get account balance
const balance = await web3.eth.getBalance('0x...');
console.log('Balance:', web3.utils.fromWei(balance, 'ether'), 'ETH');

// Interact with a smart contract
const contract = new web3.eth.Contract(ABI, CONTRACT_ADDRESS);
const result = await contract.methods.getData().call();`

  return (
    <div className="module">
      <div className="module-header">
        <h1>{t('module4.title')}</h1>
        <p className="module-description">
          {t('module4.description')}
        </p>
      </div>

      <section className="section">
        <h2>{t('module4.whatIsWeb3')}</h2>
        <p>
          <strong>Web3</strong> {t('module4.whatIsWeb3Text')}
        </p>
      </section>

      <section className="section">
        <h2>{t('module4.coreTechnologies')}</h2>
        <div className="concepts-grid">
          <ConceptCard
            icon={Wallet}
            title={t('module4.cryptoWallets')}
            description={t('module4.cryptoWalletsDesc')}
          />
          <ConceptCard
            icon={Network}
            title={t('module4.blockchainNetworks')}
            description={t('module4.blockchainNetworksDesc')}
          />
          <ConceptCard
            icon={Shield}
            title={t('module4.web3Libraries')}
            description={t('module4.web3LibrariesDesc')}
          />
          <ConceptCard
            icon={Globe}
            title={t('module4.ipfs')}
            description={t('module4.ipfsDesc')}
          />
        </div>
      </section>

      <section className="section">
        <h2>{t('module4.comparison')}</h2>
        <div className="comparison-table">
          <table>
            <thead>
              <tr>
                <th>{t('module4.aspect')}</th>
                <th>Web2</th>
                <th>Web3</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>{t('module4.control')}</strong></td>
                <td>{t('module4.web2Control')}</td>
                <td>{t('module4.web3Control')}</td>
              </tr>
              <tr>
                <td><strong>{t('module4.dataStorage')}</strong></td>
                <td>{t('module4.web2DataStorage')}</td>
                <td>{t('module4.web3DataStorage')}</td>
              </tr>
              <tr>
                <td><strong>{t('module4.identity')}</strong></td>
                <td>{t('module4.web2Identity')}</td>
                <td>{t('module4.web3Identity')}</td>
              </tr>
              <tr>
                <td><strong>{t('module4.payments')}</strong></td>
                <td>{t('module4.web2Payments')}</td>
                <td>{t('module4.web3Payments')}</td>
              </tr>
              <tr>
                <td><strong>{t('module4.censorship')}</strong></td>
                <td>{t('module4.web2Censorship')}</td>
                <td>{t('module4.web3Censorship')}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>{t('module4.web3Example')}</h2>
        <p>{t('module4.web3ExampleDesc')}</p>
        <CodeExample code={web3Example} language="javascript" />
      </section>

      <section className="section">
        <h2>{t('module4.keyConcepts')}</h2>
        <div className="key-concepts">
          <div className="concept-item">
            <h3>🔑 {t('module4.privateKeys')}</h3>
            <p>{t('module4.privateKeysDesc')}</p>
          </div>
          <div className="concept-item">
            <h3>📍 {t('module4.addresses')}</h3>
            <p>{t('module4.addressesDesc')}</p>
          </div>
          <div className="concept-item">
            <h3>⛽ {t('module4.gasFees')}</h3>
            <p>{t('module4.gasFeesDesc')}</p>
          </div>
          <div className="concept-item">
            <h3>🔗 {t('module4.rpcNodes')}</h3>
            <p>{t('module4.rpcNodesDesc')}</p>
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

export default Module4_Web3
