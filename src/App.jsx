import { Outlet } from "react-router-dom";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <header className="navbar">
        <h1 className="logo">🎓 Mi Sistema</h1>
        <nav>
          <a href="/admin">Admin</a>
          <a href="/alumno">Alumno</a>
        </nav>
      </header>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}