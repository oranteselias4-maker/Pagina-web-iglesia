import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { APP_LOGO } from "@/const";
import Calendar from "@/components/Calendar";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Verificar si hay un token guardado en localStorage
    const savedToken = localStorage.getItem("adminToken");
    if (savedToken) {
      setToken(savedToken);
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        setToken(data.token);
        setIsAuthenticated(true);
        localStorage.setItem("adminToken", data.token);
        setUsername("");
        setPassword("");
      } else {
        setError("Usuario o contraseña incorrectos");
      }
    } catch (err) {
      setError("Error al conectar con el servidor");
    }
  };

  const handleLogout = () => {
    setToken("");
    setIsAuthenticated(false);
    localStorage.removeItem("adminToken");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        {/* Header */}
        <header className="bg-white shadow-md sticky top-0 z-50">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src={APP_LOGO} alt="Logo" className="h-10 w-10 object-contain" />
              <span className="font-bold text-lg hidden sm:inline">Palabra de Dios</span>
            </div>
            <Link href="/">
              <Button variant="outline" className="bg-blue-500 text-white hover:bg-blue-600">
                ← Volver
              </Button>
            </Link>
          </nav>
        </header>

        {/* Login Form */}
        <main className="flex-1 max-w-md mx-auto px-4 py-12 w-full flex items-center justify-center">
          <div className="w-full bg-white border border-gray-200 rounded-lg p-8 shadow-md">
            <h1 className="text-2xl font-bold mb-6 text-center">Panel de Administración</h1>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Usuario</label>
                <Input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ingresa tu usuario"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Contraseña</label>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  required
                />
              </div>

              {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded">{error}</div>}

              <Button type="submit" className="w-full bg-blue-500 text-white hover:bg-blue-600">
                Iniciar Sesión
              </Button>
            </form>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="mb-2">© 2025 Iglesia Palabra de Dios Fiel y Verdadera. Todos los derechos reservados.</p>
            <p className="text-sm italic">"Palabra fiel es esta, y digna de ser recibida por todos" - 1 Timoteo 4:9</p>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={APP_LOGO} alt="Logo" className="h-10 w-10 object-contain" />
            <span className="font-bold text-lg hidden sm:inline">Palabra de Dios - Admin</span>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex gap-2">
            <Link href="/">
              <Button variant="outline" className="bg-blue-500 text-white hover:bg-blue-600">
                Inicio
              </Button>
            </Link>
            <Button variant="outline" className="bg-red-500 text-white hover:bg-red-600" onClick={handleLogout}>
              Cerrar Sesión
            </Button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t flex flex-col gap-2 p-4">
            <Link href="/">
              <Button variant="outline" className="w-full bg-blue-500 text-white hover:bg-blue-600">
                Inicio
              </Button>
            </Link>
            <Button variant="outline" className="w-full bg-red-500 text-white hover:bg-red-600" onClick={handleLogout}>
              Cerrar Sesión
            </Button>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12 w-full">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center">Gestión de Calendario</h1>

        <Calendar isAdmin={true} token={token} />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">© 2025 Iglesia Palabra de Dios Fiel y Verdadera. Todos los derechos reservados.</p>
          <p className="text-sm italic">"Palabra fiel es esta, y digna de ser recibida por todos" - 1 Timoteo 4:9</p>
        </div>
      </footer>
    </div>
  );
}
