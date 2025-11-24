import Link from 'next/link'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <h1 className="logo">Products Store</h1>
        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>
    </header>
  )
}
