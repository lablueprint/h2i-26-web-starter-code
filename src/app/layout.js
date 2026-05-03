import { Fredoka } from 'next/font/google'
import './globals.css'

const fredokaOne = Fredoka({
  weight: '700',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata = {
  title: 'Route Kitchen',
  description: 'A Companion App for the Bicycle Kitchen® in Sunny Los Angeles',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={fredokaOne.className}>{children}</body>
    </html>
  )
}
