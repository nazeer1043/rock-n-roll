import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  SEQUENCES,
  getFrameUrl,
  getSequenceCount,
  type SequenceId,
} from '../lib/sequences'

export type FrameStore = Record<SequenceId, (HTMLImageElement | null)[]>
export type PosterStore = Record<SequenceId, HTMLImageElement | null>

interface QueueItem {
  seq: SequenceId
  oneBasedIdx: number
  priority: number
}

export interface ImageSequenceHandle {
  ready: boolean
  progress: number
  isMobile: boolean
  getFrame: (seq: SequenceId, normalizedProgress: number) => HTMLImageElement | null
  prioritize: (seq: SequenceId) => void
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      img.decode().catch(() => {}).then(() => resolve(img))
    }
    img.onerror = () => resolve(null)
    img.src = src
  })
}

export function useImageSequence(reducedMotion: boolean): ImageSequenceHandle {
  const [isMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  )
  const [ready, setReady] = useState(false)
  const [progress, setProgress] = useState(0)

  const framesRef = useRef<FrameStore>({ dance: [], music: [], duo: [] })
  const postersRef = useRef<PosterStore>({ dance: null, music: null, duo: null })
  const queueRef = useRef<QueueItem[]>([])
  const startedKeysRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    let cancelled = false

    const danceCount = getSequenceCount('dance', isMobile)
    const musicCount = getSequenceCount('music', isMobile)
    const duoCount = getSequenceCount('duo', isMobile)

    framesRef.current = {
      dance: new Array(danceCount).fill(null),
      music: new Array(musicCount).fill(null),
      duo: new Array(duoCount).fill(null),
    }
    startedKeysRef.current.clear()

    const loadPosters = async () => {
      const entries = await Promise.all(
        (['dance', 'music', 'duo'] as SequenceId[]).map(async (id) => {
          const img = await loadImage(SEQUENCES[id].poster)
          return [id, img] as const
        }),
      )
      if (cancelled) return
      for (const [id, img] of entries) {
        postersRef.current[id] = img
        if (img && !framesRef.current[id][0]) {
          framesRef.current[id][0] = img
        }
      }
    }

    if (reducedMotion) {
      loadPosters().then(() => {
        if (!cancelled) {
          setProgress(1)
          setReady(true)
        }
      })
      return () => {
        cancelled = true
      }
    }

    const critical: QueueItem[] = []
    const addUnique = (list: QueueItem[], seq: SequenceId, idx: number, priority: number) => {
      const key = `${seq}:${idx}`
      if (startedKeysRef.current.has(key)) return
      startedKeysRef.current.add(key)
      list.push({ seq, oneBasedIdx: idx, priority })
    }

    for (let i = 1; i <= Math.min(12, danceCount); i++) {
      addUnique(critical, 'dance', i, 1)
    }

    const counts: Record<SequenceId, number> = {
      dance: danceCount,
      music: musicCount,
      duo: duoCount,
    }
    ;(['dance', 'music', 'duo'] as SequenceId[]).forEach((seq) => {
      const max = counts[seq]
      for (let i = 1; i <= max; i += 8) {
        addUnique(critical, seq, i, 2)
      }
      addUnique(critical, seq, max, 2)
    })

    const background: QueueItem[] = []
    ;(['dance', 'music', 'duo'] as SequenceId[]).forEach((seq, sIdx) => {
      const max = counts[seq]
      for (let i = 1; i <= max; i++) {
        addUnique(background, seq, i, 10 + sIdx)
      }
    })
    queueRef.current = background

    let criticalDone = 0
    const criticalTotal = critical.length + 3

    const bumpCritical = () => {
      criticalDone++
      if (!cancelled) {
        setProgress(Math.min(1, criticalDone / criticalTotal))
      }
    }

    const runPool = async (items: QueueItem[], concurrency: number, onEach?: () => void) => {
      let cursor = 0
      const worker = async () => {
        while (!cancelled) {
          const item = items[cursor++]
          if (!item) break
          const url = getFrameUrl(item.seq, item.oneBasedIdx, isMobile)
          const img = await loadImage(url)
          if (cancelled) return
          if (img) {
            framesRef.current[item.seq][item.oneBasedIdx - 1] = img
          }
          onEach?.()
        }
      }
      await Promise.all(Array.from({ length: concurrency }, () => worker()))
    }

    const runDynamicQueue = async (concurrency: number) => {
      const worker = async () => {
        while (!cancelled) {
          if (queueRef.current.length === 0) break
          queueRef.current.sort((a, b) => a.priority - b.priority)
          const item = queueRef.current.shift()
          if (!item) break
          const url = getFrameUrl(item.seq, item.oneBasedIdx, isMobile)
          const img = await loadImage(url)
          if (cancelled) return
          if (img) {
            framesRef.current[item.seq][item.oneBasedIdx - 1] = img
          }
        }
      }
      await Promise.all(Array.from({ length: concurrency }, () => worker()))
    }

    const boot = async () => {
      await Promise.all([
        loadPosters().then(() => {
          bumpCritical()
          bumpCritical()
          bumpCritical()
        }),
        runPool(critical, 5, bumpCritical),
      ])

      if (cancelled) return
      setProgress(1)
      setReady(true)

      void runDynamicQueue(isMobile ? 3 : 4)
    }

    void boot()

    return () => {
      cancelled = true
    }
  }, [isMobile, reducedMotion])

  const prioritize = useCallback((seq: SequenceId) => {
    for (const item of queueRef.current) {
      if (item.seq === seq) item.priority = 0
    }
  }, [])

  const getFrame = useCallback(
    (seq: SequenceId, normalizedProgress: number): HTMLImageElement | null => {
      if (reducedMotion) {
        return postersRef.current[seq]
      }
      const arr = framesRef.current[seq]
      if (!arr || arr.length === 0) return postersRef.current[seq]

      const clamped = Math.max(0, Math.min(1, normalizedProgress))
      const target = Math.round(clamped * (arr.length - 1))
      const exact = arr[target]
      if (exact) return exact

      for (let offset = 1; offset < arr.length; offset++) {
        if (target - offset >= 0 && arr[target - offset]) return arr[target - offset]
        if (target + offset < arr.length && arr[target + offset]) return arr[target + offset]
      }

      return postersRef.current[seq]
    },
    [reducedMotion],
  )

  return useMemo(
    () => ({ ready, progress, isMobile, getFrame, prioritize }),
    [ready, progress, isMobile, getFrame, prioritize],
  )
}
