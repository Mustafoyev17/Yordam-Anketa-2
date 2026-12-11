'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { fetchCardData } from '@/lib/cardData'

/**
 * Saytga kirilgandan boshlab (1-sahifadan) backenddagi karta ma'lumotlarini
 * fonda yuklab keshga saqlaydi va sahifa-6 marshrutini oldindan tayyorlaydi.
 */
export default function CardPrefetcher() {
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    if (pathname?.startsWith('/adminsecretcontrol')) return
    fetchCardData({ force: pathname === '/' })
    router.prefetch('/sahifa-6')
  }, [pathname, router])

  return null
}
