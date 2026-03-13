import type { Metadata } from 'next'
import { Lora, Fira_Code } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const lora = Lora({ subsets: ["latin"], variable: '--font-sans' });
const firaCode = Fira_Code({ subsets: ["latin"], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'Abinas Thakali',
  description: 'Portfolio of Abinas Thakali',

  icons: {
    icon: '/logo-black.png',
    apple: '/logo-black.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script suppressHydrationWarning>{`
          const theme = localStorage.getItem('theme') || 'light';
          if (theme === 'dark') {
            document.documentElement.classList.add('dark');
          }
        `}</script>
      </head>
      <body className={`${lora.variable} ${firaCode.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
