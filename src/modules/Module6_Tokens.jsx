import { Coins, Gift, Image, Users } from 'lucide-react'
import ConceptCard from '../components/ConceptCard'
import CodeExample from '../components/CodeExample'
import { useTranslation } from '../hooks/useTranslation'

function Module6_Tokens({ onComplete, isCompleted }) {
  const { t } = useTranslation()

  const erc20Example = `// ERC-20 Token Standard Example
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyToken is ERC20 {
    constructor() ERC20("MyToken", "MTK") {
        _mint(msg.sender, 1000000 * 10 ** decimals());
    }

    function mint(address to, uint256 amount) public {
        _mint(to, amount);
    }
}`

  return (
    <div className="module">
      <div className="module-header">
        <h1>{t('module6.title')}</h1>
        <p className="module-description">
          {t('module6.description')}
        </p>
      </div>

      <section className="section">
        <h2>{t('module6.whatAreTokens')}</h2>
        <p>
          <strong>{t('module6.whatAreTokens').replace('?', '')}</strong> {t('module6.whatAreTokensText')}
        </p>
      </section>

      <section className="section">
        <h2>{t('module6.typesOfTokens')}</h2>
        <div className="concepts-grid">
          <ConceptCard
            icon={Coins}
            title={t('module6.cryptocurrencies')}
            description={t('module6.cryptocurrenciesDesc')}
          />
          <ConceptCard
            icon={Gift}
            title={t('module6.erc20Tokens')}
            description={t('module6.erc20TokensDesc')}
          />
          <ConceptCard
            icon={Image}
            title={t('module6.nfts')}
            description={t('module6.nftsDesc')}
          />
          <ConceptCard
            icon={Users}
            title={t('module6.governanceTokens')}
            description={t('module6.governanceTokensDesc')}
          />
        </div>
      </section>

      <section className="section">
        <h2>{t('module6.tokenStandards')}</h2>
        <div className="standards-list">
          <div className="standard-card">
            <h3>{t('module6.erc20')}</h3>
            <p><strong>{t('module6.erc20Title')}</strong></p>
            <ul>
              <li>{t('module6.erc20Point1')}</li>
              <li>{t('module6.erc20Point2')}</li>
              <li>{t('module6.erc20Point3')}</li>
            </ul>
          </div>
          <div className="standard-card">
            <h3>{t('module6.erc721')}</h3>
            <p><strong>{t('module6.erc721Title')}</strong></p>
            <ul>
              <li>{t('module6.erc721Point1')}</li>
              <li>{t('module6.erc721Point2')}</li>
              <li>{t('module6.erc721Point3')}</li>
            </ul>
          </div>
          <div className="standard-card">
            <h3>{t('module6.erc1155')}</h3>
            <p><strong>{t('module6.erc1155Title')}</strong></p>
            <ul>
              <li>{t('module6.erc1155Point1')}</li>
              <li>{t('module6.erc1155Point2')}</li>
              <li>{t('module6.erc1155Point3')}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>{t('module6.erc20Example')}</h2>
        <p>{t('module6.erc20ExampleDesc')}</p>
        <CodeExample code={erc20Example} language="solidity" />
        <div className="code-explanation">
          <h4>{t('module6.erc20Explanation')}</h4>
          <ul>
            <li>{t('module6.erc20Point1')}</li>
            <li>{t('module6.erc20Point2')}</li>
            <li>{t('module6.erc20Point3')}</li>
            <li>{t('module6.erc20Point4')}</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>{t('module6.tokenUseCases')}</h2>
        <div className="use-cases-grid">
          <div className="use-case-box">
            <h3>💵 {t('module6.stablecoins')}</h3>
            <p>{t('module6.stablecoinsDesc')}</p>
          </div>
          <div className="use-case-box">
            <h3>🎮 {t('module6.gaming')}</h3>
            <p>{t('module6.gamingDesc')}</p>
          </div>
          <div className="use-case-box">
            <h3>🎨 {t('module6.digitalArt')}</h3>
            <p>{t('module6.digitalArtDesc')}</p>
          </div>
          <div className="use-case-box">
            <h3>🏛️ {t('module6.governance')}</h3>
            <p>{t('module6.governanceDesc')}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>{t('module6.keyConcepts')}</h2>
        <div className="key-concepts-list">
          <div className="concept-box">
            <h3>{t('module6.minting')}</h3>
            <p>{t('module6.mintingDesc')}</p>
          </div>
          <div className="concept-box">
            <h3>{t('module6.burning')}</h3>
            <p>{t('module6.burningDesc')}</p>
          </div>
          <div className="concept-box">
            <h3>{t('module6.transfer')}</h3>
            <p>{t('module6.transferDesc')}</p>
          </div>
          <div className="concept-box">
            <h3>{t('module6.approval')}</h3>
            <p>{t('module6.approvalDesc')}</p>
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

export default Module6_Tokens
