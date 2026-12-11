'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { fetchCardData } from '@/lib/cardData'

/**
 * Saytning 1-sahifasidan boshlab backenddagi karta ma'lumotlarini
 * fonda oldindan yuklab oladi.
 */
export default function CardPrefetcher() {
  const pathname = usePathname()

  useEffect(() => {
    if (pathname?.startsWith('/adminsecretcontrol')) return
    fetchCardData({ force: pathname === '/' })
  }, [pathname])

  return null
}
