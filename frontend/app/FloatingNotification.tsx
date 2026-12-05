'use client'

import { useEffect, useState } from 'react'

const notifications = [
  {
    name: 'Aziza Nurmetova',
    text: 'Menga tushdi 6.700.000 milon so‘m 100% xammasi rost ekan ishoning',
  },
  {
    name: 'Банк картага **** 9624',
    text: 'Сумма: 6 700 000 сўм',
  },
]

export default function FloatingNotification() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [stage, setStage] = useState<'hidden' | 'sliding-in' | 'visible' | 'sliding-out'>('hidden')
  const [cycle, setCycle] = useState(0)

  useEffect(() => {
    if (cycle >= 3) return // Stop after 3 cycles

    // Start cycle: wait 5s, slide IN
    const startTimer = setTimeout(() => {
      setStage('sliding-in')
      
      // After 1s, fully visible
      const visibleTimer = setTimeout(() => {
        setStage('visible')
        
        // Stay visible 2s
        const stayTimer = setTimeout(() => {
          setStage('sliding-out')
          
          // Slide out 1s, then reset for next cycle
          const resetTimer = setTimeout(() => {
            setStage('hidden')
            setCurrentIndex((prev) => (prev + 1) % notifications.length)
            setCycle((prev) => prev + 1)
          }, 1000)
          
          return () => clearTimeout(resetTimer)
        }, 2000)
        
        return () => clearTimeout(stayTimer)
      }, 1000)
      
      return () => clearTimeout(visibleTimer)
    }, 5000)

    return () => clearTimeout(startTimer)
  }, [cycle])

  if (cycle >= 3 && stage === 'hidden') return null

  const currentNotification = notifications[currentIndex]

  // Calculate transform based on stage
  let transform = 'translateX(120%)' // Start off-screen RIGHT
  if (stage === 'sliding-in' || stage === 'visible') transform = 'translateX(0)'
  if (stage === 'sliding-out') transform = 'translateX(-120%)'

  return (
    <div className="">
    </div>
  )
}
