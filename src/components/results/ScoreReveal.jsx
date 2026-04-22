import { useEffect, useState } from 'react'
import { Copy } from 'lucide-react'
import BandBadge from './BandBadge.jsx'
import Card from '../ui/Card.jsx'
import Button from '../ui/Button.jsx'

export default function ScoreReveal({ candidateName, referenceCode, total, band }) {
  const [displayScore, setDisplayScore] = useState(0)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let frame = 0
    const start = performance.now()

    const animate = (time) => {
      const progress = Math.min(1, (time - start) / 1500)
      setDisplayScore(Math.round(total * progress))
      if (progress < 1) {
        frame = requestAnimationFrame(animate)
      }
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [total])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(referenceCode)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <Card className="overflow-hidden p-6 md:p-8">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gb-red via-gb-gold to-gb-blue" />
      <div className="relative flex flex-col gap-5">
        <p className="font-body-strong uppercase tracking-[0.16em] text-gb-red">Resultado oficial</p>
        <div className="font-display text-[88px] leading-none text-gb-navy dark:text-white md:text-[120px]">
          {displayScore}
        </div>
        <BandBadge band={band} className="w-fit" />
        <div className="grid gap-3 text-left md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="font-display text-3xl text-gb-navy dark:text-white">{candidateName}</p>
            <p className="mt-1 text-gb-slate dark:text-white/72">Código de referência: {referenceCode}</p>
          </div>
          <Button variant="secondary" onClick={handleCopy}>
            <Copy size={18} />
            {copied ? 'Copiado' : 'Copiar código'}
          </Button>
        </div>
      </div>
    </Card>
  )
}
