import { Button } from "@/components/ui/button";
import { APP_LOGO } from "@/const";
import { Link } from "wouter";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header/Navigation */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={APP_LOGO} alt="Logo" className="h-10 w-10 object-contain" />
            <span className="font-bold text-lg hidden sm:inline">Palabra de Dios</span>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex gap-2">
            <Link href="/">
              <Button variant="outline" className="bg-blue-500 text-white hover:bg-blue-600">Inicio</Button>
            </Link>
            <Link href="/nosotros">
              <Button variant="outline" className="bg-green-500 text-white hover:bg-green-600">Nosotros</Button>
            </Link>
            <Link href="/servicios">
              <Button variant="outline" className="bg-purple-500 text-white hover:bg-purple-600">Servicios</Button>
            </Link>
            <Link href="/noticias">
              <Button variant="outline" className="bg-pink-500 text-white hover:bg-pink-600">Noticias</Button>
            </Link>
            <Link href="/donaciones">
              <Button variant="outline" className="bg-orange-500 text-white hover:bg-orange-600">Donaciones</Button>
            </Link>
            <Link href="/contacto">
              <Button variant="outline" className="bg-teal-500 text-white hover:bg-teal-600">Contacto</Button>
            </Link>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t flex flex-col gap-2 p-4">
            <Link href="/">
              <Button variant="outline" className="w-full bg-blue-500 text-white hover:bg-blue-600">Inicio</Button>
            </Link>
            <Link href="/nosotros">
              <Button variant="outline" className="w-full bg-green-500 text-white hover:bg-green-600">Nosotros</Button>
            </Link>
            <Link href="/servicios">
              <Button variant="outline" className="w-full bg-purple-500 text-white hover:bg-purple-600">Servicios</Button>
            </Link>
            <Link href="/noticias">
              <Button variant="outline" className="w-full bg-pink-500 text-white hover:bg-pink-600">Noticias</Button>
            </Link>
            <Link href="/donaciones">
              <Button variant="outline" className="w-full bg-orange-500 text-white hover:bg-orange-600">Donaciones</Button>
            </Link>
            <Link href="/contacto">
              <Button variant="outline" className="w-full bg-teal-500 text-white hover:bg-teal-600">Contacto</Button>
            </Link>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">
        {/* Hero section with background */}
        <section
          className="relative min-h-screen flex items-center justify-center text-center bg-cover bg-center"
          style={{
            backgroundImage: "url(/fondo-congregacion.jpg)",
            backgroundAttachment: "fixed",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* Content */}
          <div className="relative z-10 px-4 max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Iglesia Cristiana
            </h1>
            <h2 className="text-2xl md:text-3xl text-blue-300 mb-6">
              Palabra de Dios Fiel y Verdadera
            </h2>
            <p className="text-lg md:text-xl text-white italic mb-8">
              "Palabra fiel es esta, y digna de ser recibida por todos" - 1 Timoteo 4:9
            </p>
            <Link href="/nosotros">
              <Button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 text-lg">
                Conoce Más
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">
            © 2025 Iglesia Palabra de Dios Fiel y Verdadera. Todos los derechos reservados.
          </p>
          <p className="text-sm italic">
            "Palabra fiel es esta, y digna de ser recibida por todos" - 1 Timoteo 4:9
          </p>
        </div>
      </footer>
    </div>
  );
}
