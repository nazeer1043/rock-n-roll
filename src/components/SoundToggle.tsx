import { useRef, useState } from 'react'

// Off by default: audio only starts when the visitor asks for it.
export default function SoundToggle() {
  const audio = useRef<HTMLAudioElement>(null)
  const [on, setOn] = useState(false)
  const toggle = () => {
    const el = audio.current
    if (!el) return
    if (on) el.pause()
    else void el.play().catch(() => setOn(false))
    setOn(!on)
  }
  return (
    <>
      <audio ref={audio} src="/audio/guitar.mp3" loop preload="none" />
      <button type="button" onClick={toggle} aria-pressed={on}
        className="fixed bottom-5 right-5 z-40 border border-[#C6A36B]/60 bg-[#100F12]/80 px-4 py-2 text-xs uppercase tracking-widest text-[#E8E0D5] backdrop-blur">
        {on ? 'Sound on' : 'Sound off'}
      </button>
    </>
  )
}
