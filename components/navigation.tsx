'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Navigation() {
  const [isDark, setIsDark] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const isDarkMode = document.documentElement.classList.contains('dark')
    setIsDark(isDarkMode)
  }, [])

  const toggleTheme = () => {
    const root = document.documentElement
    root.classList.toggle('dark')
    const newIsDark = root.classList.contains('dark')
    setIsDark(newIsDark)
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light')
  }

  return (
    <nav className="fixed top-0 w-full bg-background z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex justify-between items-center">
        <a
          href="/"
          className="text-xl sm:text-2xl font-bold tracking-wider transition"
          style={{ color: 'inherit' }}
          onMouseEnter={e => (e.currentTarget.style.color = '#C8912A')}
          onMouseLeave={e => (e.currentTarget.style.color = '')}
        >
          ABINAS THAKALI
        </a>
        <div className="flex items-center gap-4 sm:gap-8">
          <a
            href="/"
            className="text-sm sm:text-lg font-semibold tracking-wide transition"
            onMouseEnter={e => (e.currentTarget.style.color = '#C8912A')}
            onMouseLeave={e => (e.currentTarget.style.color = '')}
          >
            HOME
          </a>
          <Link
            href="/about"
            className="text-sm sm:text-lg font-semibold tracking-wide transition"
            onMouseEnter={e => (e.currentTarget.style.color = '#C8912A')}
            onMouseLeave={e => (e.currentTarget.style.color = '')}
          >
            ABOUT
          </Link>
          {isMounted && (
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-muted rounded-lg transition"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}
