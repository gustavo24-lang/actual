import { useState } from 'react'
import './App.css'
import { Link } from "react-router-dom" 
import { Leaf, Menu, X } from "lucide-react"


export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-b-yellow-900 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center -ml-14">
            <img className="h-40 w-auto " src="/logo.png" alt="Natura Logo" />
            </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium hover:scale-105 transition-transform">
              Inicio
            </Link>
            <Link to="/catalogo" className="text-sm font-medium hover:scale-105 transition-transform">
              Catálogo
            </Link>
            <Link to="/contacto" className="text-sm font-medium hover:scale-105 transition-transform">
              Contacto
            </Link>
            <Link to="/ubicacion" className="text-sm font-medium hover:scale-105 transition-transform">
              Ubicación
            </Link>
          </nav>

          <button
            className="md:hidden p-2 rounded hover:bg-gray-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 space-y-3 border-t">
            <Link to="/" className="block py-2 text-sm font-medium hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Inicio
            </Link>
            <Link to="/catalogo" className="block py-2 text-sm font-medium hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Catálogo
            </Link>
            <Link to="/contacto" className="block py-2 text-sm font-medium hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Contacto
            </Link>
            <Link to="/ubicacion" className="block py-2 text-sm font-medium hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
              Ubicación
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
