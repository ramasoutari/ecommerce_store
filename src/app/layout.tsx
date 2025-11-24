import Header from './components/header'
import './globals.css'

export const metadata = {
  title: 'Products Store',
  description: 'Best products online',
}

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main style={{ padding: '40px 20px', maxWidth: '1800px', margin: '0 auto' }}>
          {children}
        </main>
      </body>
    </html>
  )
}
