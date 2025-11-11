import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { APP_LOGO } from "@/const";
import { useState } from "react";
import Calendar from "@/components/Calendar";

export default function Servicios() {
  const [menuOpen, setMenuOpen] = useState(false);

  const services = [
    {
      title: "Cultos Dominicales",
      icon: "🙏",
      description: "Reuniones de adoración y predicación cada domingo para fortalecer nuestra fe y comunidad.",
    },
    {
      title: "Educación Cristiana",
      icon: "📚",
      description: "Formación académica de calidad con valores evangélicos para el desarrollo integral de nuestros estudiantes.",
    },
    {
      title: "Ministerios",
      icon: "👥",
      description: "Grupos de jóvenes, mujeres y discipulado para el crecimiento espiritual de todos.",
    },
  ];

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
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center">Nuestros Servicios</h1>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-8 shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Calendario de Actividades */}
        <div className="mb-12 bg-gray-50 border border-gray-200 rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-8 text-center">Calendario de Actividades</h2>
          <Calendar isAdmin={false} />
        </div>

        {/* Back button */}
        <Link href="/">
          <Button variant="outline" className="bg-orange-500 text-white hover:bg-orange-600">
            ← Volver al Inicio
          </Button>
        </Link>
        <Link href="/admin">
          <Button variant="outline" className="bg-gray-700 text-white hover:bg-gray-800 ml-2">
            Panel de Administración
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
