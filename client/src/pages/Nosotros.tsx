import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { APP_LOGO } from "@/const";
import { useState } from "react";

export default function Nosotros() {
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
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Sobre Nosotros</h1>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Left column - Description */}
          <div className="space-y-4 text-gray-700">
            <p>
              La Iglesia Cristiana Palabra de Dios Fiel y Verdadera es una comunidad de fe dedicada a la predicación del Evangelio y la formación integral de nuestros miembros y estudiantes.
            </p>
            <p>
              Contamos con un colegio que ofrece educación de calidad basada en principios cristianos, preparando a nuestros estudiantes para ser líderes responsables en la sociedad.
            </p>
            <p>
              Ubicados en Los Portales, Escuintla, Guatemala, nos comprometemos con la excelencia académica y el desarrollo espiritual de nuestra comunidad.
            </p>
          </div>

          {/* Right column - Mission and Vision */}
          <div className="space-y-6">
            {/* Mission */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
              <h3 className="text-xl font-bold text-blue-700 mb-3">Nuestra Misión</h3>
              <p className="text-gray-700">
                Proclamar el Evangelio de Jesucristo y formar integralmente a nuestros estudiantes en valores cristianos, académicos y cívicos para que sean agentes de cambio en la sociedad.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded">
              <h3 className="text-xl font-bold text-green-700 mb-3">Nuestra Visión</h3>
              <p className="text-gray-700">
                Ser una institución educativa y religiosa reconocida por su excelencia, compromiso con la fe cristiana y la formación de líderes transformadores.
              </p>
            </div>
          </div>
        </div>

        {/* Back button */}
        <Link href="/">
          <Button variant="outline" className="bg-orange-500 text-white hover:bg-orange-600">
            ← Volver al Inicio
          </Button>
        </Link>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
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
