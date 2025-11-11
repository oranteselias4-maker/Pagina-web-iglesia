import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { APP_LOGO } from "@/const";
import { useState } from "react";

export default function Contacto() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Mensaje enviado exitosamente. Nos contactaremos pronto.");
    setFormData({ nombre: "", email: "", mensaje: "" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-cyan-50">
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
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center">Contacto</h1>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Contact Information */}
          <div className="space-y-6">
            {/* Location */}
            <div className="flex gap-4">
              <div className="text-2xl text-teal-600">📍</div>
              <div>
                <h3 className="font-bold text-lg text-gray-800 mb-1">Ubicación</h3>
                <p className="text-gray-700">
                  Col. Los Portales, Escuintla<br />
                  Guatemala C.A.
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="text-2xl text-teal-600">📞</div>
              <div>
                <h3 className="font-bold text-lg text-gray-800 mb-1">Teléfono</h3>
                <p className="text-gray-700">+502 XXXX-XXXX</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4">
              <div className="text-2xl text-teal-600">✉️</div>
              <div>
                <h3 className="font-bold text-lg text-gray-800 mb-1">Email</h3>
                <p className="text-gray-700">ig.palabradedios@gmail.com</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="text-2xl text-teal-600">⏰</div>
              <div>
                <h3 className="font-bold text-lg text-gray-800 mb-1">Horarios</h3>
                <p className="text-gray-700">
                  Cultos: Domingos 10:00 AM<br />
                  Escuela: Lunes a Viernes 7:00 AM - 4:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-bold text-gray-700 bg-orange-500 text-white px-2 py-1 rounded mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-teal-500 bg-green-50"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-bold text-gray-700 bg-pink-500 text-white px-2 py-1 rounded mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-teal-500 bg-blue-50"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-bold text-gray-700 bg-red-500 text-white px-2 py-1 rounded mb-2">
                  Mensaje
                </label>
                <textarea
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-teal-500 bg-green-50"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>

        {/* Back button */}
        <div className="flex justify-center">
          <Link href="/">
            <Button variant="outline" className="bg-yellow-500 text-white hover:bg-yellow-600">
              ← Volver al Inicio
            </Button>
          </Link>
        </div>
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
