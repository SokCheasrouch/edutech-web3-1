import { Copy, Check } from 'lucide-react'
import { useState } from 'react'

function CodeExample({ code, language = 'javascript' }) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="code-example">
      <div className="code-header">
        <span className="code-language">{language}</span>
        <button className="copy-btn" onClick={copyToClipboard}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </div>
      <pre className="code-block">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export default CodeExample
