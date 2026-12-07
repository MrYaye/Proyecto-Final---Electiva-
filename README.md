# 👟 PasoFirme · Tienda de zapatos

Aplicación web desarrollada con **React + Vite** como proyecto final de la asignatura *React con AI*.
**Línea de desarrollo:** 3.31 Venta de zapatos.

PasoFirme es una tienda de calzado en línea con catálogo paginado, filtros, detalle de producto, un asistente de inteligencia artificial que recomienda zapatos, un formulario de contacto validado y una vista de propuesta de valor.

---

## 👥 Integrantes y aportes

| Integrante | Aportes |
|---|---|
| **Juan** | Base del proyecto (rutas, Context, Navbar, Footer, estilos), Home, Catálogo (datos, tarjeta, filtros, paginación, sidebar), servicio de IA y chat |
| **Brayan** | Proyecto base con Vite, estructura de carpetas, vista de Stack y estudios, formulario de contacto con validaciones, propuesta de valor, README |

---

## 🛠️ Tecnologías

- **React 19** + **Vite**
- **React Router DOM** (navegación entre vistas)
- **Context API** (`useContext`) para el estado global
- **Gemini API** (Google AI Studio) para el chat con IA
- **Oxlint** como linter
- **Git y GitHub** para el control de versiones

---

## ✅ Requisitos previos

Antes de instalar, verifica que tienes:

| Herramienta | Cómo comprobarla | Dónde obtenerla |
|---|---|---|
| Node.js (v18 o superior) | `node -v` | https://nodejs.org |
| npm | `npm -v` | Viene con Node.js |
| Git | `git --version` | https://git-scm.com |
| API key de Gemini | — | https://aistudio.google.com |

---

## 🚀 Instalación paso a paso

### 1. Clonar el repositorio

```bash
git clone https://github.com/MrYaye/Proyecto-Final---Electiva-.git
cd Proyecto-Final---Electiva-
```

### 2. Cambiar a la rama de desarrollo

```bash
git checkout develop
```

### 3. Instalar las dependencias

```bash
npm install
```

Esto descarga todo lo que figura en `package.json` (React, React Router, Vite, etc.). No hace falta instalar `react-router-dom` por separado.

### 4. Configurar las variables de entorno

Copia el archivo de ejemplo:

```bash
# Windows (PowerShell)
Copy-Item .env.example .env

# Mac / Linux
cp .env.example .env
```

Abre `.env` y pega tu clave:

```
VITE_AI_API_KEY=tu_clave_aqui
VITE_AI_MODEL=gemini-2.0-flash
```

> Cómo obtener la clave: entra a https://aistudio.google.com, inicia sesión y crea una **API key**.
> Si aparece un error de "modelo no encontrado", revisa en AI Studio qué modelo está disponible y cámbialo en `VITE_AI_MODEL`.

⚠️ El archivo `.env` **nunca se sube a GitHub** (está en `.gitignore`). Cada integrante crea el suyo.

### 5. Ejecutar la aplicación

```bash
npm run dev
```

Abre en el navegador: **http://localhost:5173**

> Si cambias el `.env`, detén el servidor (`Ctrl + C`) y vuelve a ejecutar `npm run dev`; Vite solo lee ese archivo al arrancar.

### 6. Otros comandos útiles

| Comando | Qué hace |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Muestra la versión de producción localmente |
| `npm run lint` | Revisa el código con el linter |

---

## 🗂️ Estructura del proyecto

```
Proyecto-Final---Electiva-/
├── public/
├── src/
│   ├── assets/          imágenes
│   ├── components/      componentes reutilizables
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ShoeCard.jsx
│   │   ├── Filters.jsx
│   │   ├── Pagination.jsx
│   │   ├── Sidebar.jsx
│   │   ├── ChatBox.jsx
│   │   ├── ContactForm.jsx
│   │   └── Carousel.jsx
│   ├── context/
│   │   └── AppContext.jsx    estado global (useContext)
│   ├── data/
│   │   ├── store.js          datos de la tienda
│   │   ├── shoes.js          catálogo de zapatos
│   │   └── stack.js          stack, herramientas de IA y experiencias
│   ├── pages/           las 5 vistas
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   ├── Stack.jsx
│   │   ├── Chat.jsx
│   │   └── ValueProposal.jsx
│   ├── services/
│   │   └── aiService.js      conexión con la API de IA
│   ├── styles/          estilos por vista
│   ├── utils/
│   │   └── validators.js     validaciones del formulario
│   ├── App.jsx          rutas
│   ├── main.jsx         punto de entrada
│   └── index.css        estilos globales
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## 🧩 Módulos y funcionamiento

### 1. Home y biografía · `/`
**Responsable:** Juan
**Archivos:** `src/pages/Home.jsx`, `src/data/store.js`
Banner de presentación, 2 botones de call to action (*Ver catálogo* y *Contáctanos*), biografía con 3 elementos (origen, misión y valores) y 2 redes sociales. Los textos vienen de `store.js`.

### 2. Catálogo · `/proyectos`
**Responsable:** Juan
**Archivos:** `Projects.jsx`, `ShoeCard.jsx`, `Filters.jsx`, `Pagination.jsx`, `Sidebar.jsx`, `shoes.js`
- Carga de **12 zapatos** con una Promesa (`fetchShoes`) dentro de un `useEffect`.
- **Paginación** de 10 elementos por página.
- Cada tarjeta muestra **5 atributos**: nombre, imagen, precio, marca y categoría.
- **Filtros:** un selector por categoría y un campo de texto por marca, con botones *Filtrar* y *Limpiar filtros*.
- **Sidebar de detalle** con los **8 atributos** (agrega tallas, color y descripción). El zapato seleccionado se comparte con `useContext`.

### 3. Stack y estudios · `/stack`
**Responsable:** Brayan
**Archivos:** `Stack.jsx`, `src/data/stack.js`
Tarjetas con las tecnologías usadas (con imágenes), herramientas de IA utilizadas y un **timeline** con 3 experiencias.

### 4. Chat con IA · `/chat`
**Responsable:** Juan
**Archivos:** `ChatBox.jsx`, `src/services/aiService.js`
Asistente virtual conectado a la API de Gemini que recomienda zapatos y resuelve dudas de tallas y precios.
- **Prompt engineering:** el `SYSTEM_PROMPT` define rol, tarea, reglas y formato de respuesta.
- **Optimización de tokens:** solo se envían los últimos 6 mensajes, la respuesta se limita a 300 tokens y el catálogo se envía en formato compacto.
- **Historial** guardado en el Context y en `localStorage`, por lo que sobrevive a recargar la página.

### 5. Formulario de contacto · `/chat`
**Responsable:** Brayan
**Archivos:** `ContactForm.jsx`, `src/utils/validators.js`
Campos: nombre, apellidos, correo, teléfono y descripción del proyecto.
- Nombre y apellidos: solo letras, máximo 20 caracteres.
- Correo: validado con expresión regular.
- Teléfono: solo números.
- Todos los campos son obligatorios y se muestra un mensaje de confirmación al enviar.

### 6. Propuesta de valor · `/propuesta`
**Responsable:** Brayan
**Archivos:** `ValueProposal.jsx`, `Carousel.jsx`
Carrusel con avance automático y manual, y una segunda sección con los beneficios de comprar en la tienda.

---

## 📚 Conceptos aplicados

| Concepto | Dónde se usa |
|---|---|
| Funciones y arreglos/objetos | `filter`, `map`, `slice` en el catálogo y las listas |
| Eventos | Filtros, paginación, botones, formularios |
| Promesas / `async-await` | `fetchShoes` y `askAI` |
| Componentes y props | `ShoeCard`, `Filters`, `Pagination`, `Carousel` |
| `useState` | Filtros, página actual, formulario, chat |
| `useEffect` | Carga del catálogo, autoscroll del chat, carrusel |
| `useContext` | Zapato seleccionado e historial del chat |
| Ciclo de vida | Montaje y limpieza con `useEffect` |
| Prompt engineering | `SYSTEM_PROMPT` en `aiService.js` |
| Token optimization | Historial limitado, salida máxima y catálogo compacto |
| Conexión a API de IA | `fetch` a la API de Gemini |

---

## 🌿 Flujo de trabajo con Git

- `main`: versión estable para entregar.
- `develop`: integración del trabajo.
- `feature/...`: una rama por funcionalidad.

```bash
git checkout develop
git pull
git checkout -b feature/nombre
# trabajar...
git add archivos
git commit -m "feat: descripcion"
git push -u origin feature/nombre
```

Cada rama se une a `develop` mediante **Pull Request**, revisado por el otro integrante. Los mensajes de commit siguen el formato *Conventional Commits* (`feat:`, `fix:`, `docs:`, `chore:`, `style:`).

---

## 🔒 Seguridad

La API key se carga desde variables de entorno (`VITE_AI_API_KEY`) y no se sube al repositorio. En Vite, las variables `VITE_` quedan visibles en el navegador; en un entorno de producción la llamada a la IA debería pasar por un backend o una función serverless.

---

## 🧪 Cómo probar la aplicación

1. **Home:** verifica el banner, las 3 tarjetas de biografía y las 2 redes.
2. **Catálogo:** debe haber 10 tarjetas en la página 1 y 2 en la página 2; prueba los filtros y el botón *Ver detalle*.
3. **Stack:** revisa las tarjetas, las herramientas de IA y el timeline.
4. **Chat:** escribe "¿qué tenis casuales tienes?" y recarga la página para comprobar que el historial se conserva.
5. **Formulario:** prueba campos vacíos, un correo sin `@`, números en el nombre y letras en el teléfono.
6. **Propuesta de valor:** comprueba el carrusel (flechas, puntos y avance automático).

---

## ❓ Problemas comunes

| Problema | Solución |
|---|---|
| Pantalla en blanco | Abre la consola (F12) y revisa el error; casi siempre falta un archivo o un `export default` |
| `Failed to resolve import` | El archivo no existe o el nombre/mayúsculas no coinciden |
| El chat muestra un error | Revisa la API key en `.env` y reinicia el servidor |
| Error de modelo no encontrado | Cambia `VITE_AI_MODEL` por uno disponible en AI Studio |
| `npm` no se reconoce | Instala Node.js y reinicia VS Code |

---

## 📝 Registro de cambios

| Fecha | Autor | Rama | Cambio |
|---|---|---|---|
| 06/12/2026 | Brayan | main | Proyecto base con Vite y estructura de carpetas |
| 06/12/2026 | Juan | feature/juan-base | Base: Context, Navbar, Footer y rutas |
| 07/12/2026 | Juan | feature/catalogo-juan | Catálogo con filtros, paginación y sidebar |
| 07/12/2026 | Brayan | feature/propuesta | Propuesta de valor con carrusel |

*(Agrega una fila por cada cambio relevante.)*

---

## 📄 Licencia

Proyecto académico. Asignatura: React con AI · 2026.
