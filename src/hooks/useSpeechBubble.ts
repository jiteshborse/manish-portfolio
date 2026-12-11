import { useCallback, useEffect, useRef, useState } from 'react'

export function useSpeechBubble() {
  const [fullText, setFullText] = useState<string | null>(null)
  const [typedText, setTypedText] = useState('')
  const [bouncing, setBouncing] = useState(false)

  const typingTimerRef = useRef<number | null>(null)
  const hideTimerRef = useRef<number | null>(null)

  const triggerSpeech = useCallback((text: string) => {
    if (typingTimerRef.current) window.clearInterval(typingTimerRef.current)
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current)

    setFullText(text)
    setTypedText('')
    setBouncing(true)
    window.setTimeout(() => setBouncing(false), 540)

    let i = 0
    typingTimerRef.current = window.setInterval(() => {
      i += 1
      setTypedText(text.slice(0, i))
      if (i >= text.length && typingTimerRef.current) {
        window.clearInterval(typingTimerRef.current)
        typingTimerRef.current = null
      }
    }, 18)

    hideTimerRef.current = window.setTimeout(() => {
      setFullText(null)
      setTypedText('')
    }, 8500)
  }, [])

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) window.clearInterval(typingTimerRef.current)
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current)
    }
  }, [])

  return {
    isVisible: fullText !== null,
    typedText,
    bouncing,
    triggerSpeech,
  }
}
