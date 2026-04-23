# 🚀 Fullstack Template

### React + Vite + Node.js + PostgreSQL

Plantilla base profesional para construir aplicaciones web modernas, escalables y mantenibles.

---

## 🧱 Stack Tecnológico

### Frontend

* ⚛️ React
* ⚡ Vite
* 🔀 React Router
* 📡 Axios

### Backend

* 🟢 Node.js
* 🚀 Express

### Base de Datos

* 🐘 PostgreSQL

---

## 📁 Estructura del Proyecto

```bash
sistema/
├── src/                  # Frontend (React)
│   ├── app/              # Router y configuración global
│   ├── components/       # UI reutilizable
│   ├── features/         # Lógica por módulos
│   ├── pages/            # Vistas principales
│   ├── services/         # API
│   ├── hooks/            # Custom hooks
│   └── utils/            # Helpers
│
├── server/               # Backend (Node.js)
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── middlewares/
│   │   └── config/
│   └── server.js
│
├── database/             # Scripts SQL
└── README.md
```

---

## ⚙️ Instalación

### 1. Clonar repositorio

```bash
git clone TU_REPO_URL
cd sistema
```

--- 


### 2. Instalar dependencias
npm create vite@latest . 

#### Frontend

```bash
npm install
```

#### Backend

```bash
cd server
npm init -y
npm install express cors dotenv pg
npm install nodemon -D
cd ..
```

---

## ▶️ Ejecución

### 🔹 Frontend

```bash
npm run dev
```

### 🔹 Backend

```bash
cd server
npm run dev
```

---

## 🔐 Variables de entorno

Crear archivo `.env` en `/server`:

```env
PORT=3000
DB_USER=postgres
DB_PASSWORD=1234
DB_NAME=sistema
DB_HOST=localhost
```

---

## 🐘 Base de Datos

Crear base de datos:

```sql
CREATE DATABASE sistema;
```

---

## 🌐 API

Base URL:

```
http://localhost:3000/api
```

---

## 🔗 Consumo de API

```js
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000/api",
});
```

---

## 🧠 Filosofía de arquitectura

* 📦 **Modular** → cada feature aislada
* 🔄 **Escalable** → fácil crecimiento del sistema
* 🧼 **Separación de responsabilidades**
* 🔌 **Desacoplado frontend/backend**

---

## 📌 Convenciones

* `pages/` → solo vistas
* `features/` → lógica de negocio
* `components/` → reutilizable
* `services/` → API calls

---

## 🚀 Uso como Template

1. Click en **"Use this template"** en GitHub
2. Crear nuevo proyecto
3. Instalar dependencias
4. Empezar a desarrollar

---

## 🔥 Roadmap (mejoras futuras)

* 🔐 Autenticación JWT
* 👥 Roles (Admin / Usuario)
* 🧬 ORM (Prisma / Sequelize)
* 🐳 Docker
* ☁️ Deploy (Vercel + Railway)

---

## 🧑‍💻 Autor

Proyecto base creado para acelerar desarrollo de sistemas web.

---

## 📄 Licencia

MIT
