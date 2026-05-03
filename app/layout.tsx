import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Work Estimation Calibrator — Track Estimates vs Actuals',
  description: 'Personal dashboard to log time estimates vs actual completion times to improve future estimation accuracy. For developers and engineering managers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8e15c41b-e0ba-4fe7-ada5-df82bc5ca3ba"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
