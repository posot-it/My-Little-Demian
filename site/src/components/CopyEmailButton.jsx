import { useState } from 'react'

export default function CopyEmailButton({ email }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // 복사가 막힌 브라우저에서는 메일 앱을 연다
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button type="button" className="btn btn-outline" onClick={copy}>
      {copied ? '복사했어요 ✓' : `이메일 복사 (${email})`}
    </button>
  )
}
