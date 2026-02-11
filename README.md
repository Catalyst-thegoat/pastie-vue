# 📝 Pastie - Code Snippet Sharing (Vue.js 3 + Vite)

**Share code instantly with syntax highlighting**

---

## ✨ Features

- 🔥 **Syntax Highlighting** - 20+ languages supported
- ⏱️ **Expiration Options** - 1 hour, 1 day, 1 week, or never
- 📊 **View Statistics** - Track how many times your pastes are viewed
- 🎨 **Dark Theme** - Easy on the eyes
- 🔗 **Short URLs** - Easy to share
- 📋 **One-Click Copy** - Copy code with a single click

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Vue.js 3 (Composition API) |
| **Build Tool** | Vite 5 |
| **State Management** | Pinia |
| **Routing** | Vue Router 4 |
| **Backend** | Node.js + Express |
| **Database** | SQLite (better-sqlite3) |
| **Syntax Highlighting** | Highlight.js |

---

## 🚀 Quick Start

```bash
cd pastie-vue
npm install

# Development (with hot reload)
npm run dev

# Production build
npm run build
npm start
```

**Dev URL:** http://localhost:3020  
**Production URL:** http://localhost:3021

---

## 📁 Project Structure

```
pastie-vue/
├── src/
│   ├── components/       # Vue components
│   ├── views/          # Page views
│   │   ├── Home.vue    # Create pastes
│   │   └── ViewPaste.vue # View paste
│   ├── stores/         # Pinia stores
│   │   └── paste.js    # Paste state management
│   ├── router/         # Vue Router config
│   │   └── index.js    # Route definitions
│   ├── App.vue         # Root component
│   ├── main.js         # Entry point
│   └── style.css       # Global styles
├── public/
├── server.js          # Express API server
├── vite.config.js     # Vite configuration
├── package.json
└── README.md
```

---

## 🌐 Supported Languages

| Category | Languages |
|----------|-----------|
| **Web** | JavaScript, TypeScript, HTML, CSS, JSON |
| **Backend** | Python, Java, Go, Ruby, PHP, Rust, Swift |
| **Systems** | C, C++, C#, Bash, PowerShell |
| **Data** | SQL, YAML, XML, Markdown |

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/pastes` | Create a new paste |
| GET | `/api/pastes/:id` | Get paste by ID |
| GET | `/api/pastes` | List recent pastes |
| GET | `/api/pastes/:id/raw` | Get raw content |
| DELETE | `/api/pastes/:id` | Delete a paste |
| GET | `/api/stats` | Get statistics |

---

## 🎯 Vue.js 3 Features Used

- **Composition API** with `<script setup>`
- **Pinia** for state management
- **Vue Router** for navigation
- **Reactive refs and computed properties**
- **Lifecycle hooks** (onMounted, watch)
- **Component-based architecture**

---

## 📄 License

MIT

---

**Share code instantly!** 🚀
