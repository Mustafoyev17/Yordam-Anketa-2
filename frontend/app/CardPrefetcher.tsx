'use client'

import { useEffect } from 'react'
import { fetchAndCacheCard } from '@/lib/cardCache'

/** Prefetches card details on site entry so sahifa-6 displays immediately from cache. */
export default function CardPrefetcher() {
  useEffect(() => {
    fetchAndCacheCard()
  }, [])

  return null
}
