import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import localFont from 'next/font/local'

const pretendard = localFont({
  src: [
    { path: '../../public/fonts/Pretendard-Regular.woff2', weight: '400' },
    { path: '../../public/fonts/Pretendard-Medium.woff2', weight: '500' },
    { path: '../../public/fonts/Pretendard-SemiBold.woff2', weight: '600' },
    { path: '../../public/fonts/Pretendard-Bold.woff2', weight: '700' },
  ],
  display: 'swap',
  variable: '--font-pretendard',
})

const ellieScript = localFont({
  src: '../../public/fonts/Ellie-Script.woff2',
  display: 'block',
  variable: '--font-epilogue',
})

export const metadata: Metadata = {
  title: 'GGGLog A/S 센터 | 공간기록 애프터서비스',
  description: '완공 후의 이야기, 공간기록 애프터서비스 센터',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`min-h-screen flex flex-col ${pretendard.variable} ${ellieScript.variable}`} suppressHydrationWarning>
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
