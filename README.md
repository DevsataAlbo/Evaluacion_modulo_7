# ADWeb Online - Sistema de Administración de Cursos

Sistema de gestión de cursos con Vue 3, Vuex, Vue Router y Firebase.

## Configuración de Firebase

### 1. Crear proyecto Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto llamado "adweb-online"
3. Habilita Google Analytics (opcional)

### 2. Habilitar Authentication

1. En el menú lateral, ve a Authentication
2. Haz clic en "Comenzar"
3. Habilita el proveedor "Correo electrónico/Contraseña"
4. Guarda los cambios

### 3. Crear Firestore Database

1. En el menú lateral, ve a Firestore Database
2. Haz clic en "Crear base de datos"
3. Selecciona modo "Producción"
4. Elige una ubicación
5. Crea las reglas de seguridad:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cursos/{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

### 4. Agregar cursos iniciales

En Firestore Database, crea una colección llamada "cursos" y agrega estos documentos:

**Curso 1:**
```json
{
  "codigo": "0001",
  "nombre": "HTML",
  "estado": true,
  "precio": "30000",
  "duracion": "1 mes",
  "descripcion": "curso html",
  "cupos": 10,
  "inscritos": 0,
  "img": "https://www.w3.org/html/logo/downloads/HTML5_Logo_512.png"
}
```

**Curso 2:**
```json
{
  "codigo": "0002",
  "nombre": "CSS",
  "estado": false,
  "precio": "20000",
  "duracion": "1 mes",
  "descripcion": "curso css",
  "cupos": 20,
  "inscritos": 0,
  "img": "https://lineadecodigo.com/wp-content/uploads/2014/04/css.png"
}
```

**Curso 3:**
```json
{
  "codigo": "0003",
  "nombre": "SASS",
  "estado": true,
  "precio": "40000",
  "duracion": "2 mes",
  "descripcion": "curso sass",
  "cupos": 30,
  "inscritos": 0,
  "img": "https://miro.medium.com/max/512/1*9U1toerFxB8aiFRreLxEUQ.png"
}
```

**Curso 4:**
```json
{
  "codigo": "0004",
  "nombre": "VUE",
  "estado": false,
  "precio": "50000",
  "duracion": "3 mes",
  "descripcion": "curso vue",
  "cupos": 15,
  "inscritos": 0,
  "img": "https://thumbs.gfycat.com/PinkPiercingBullsize_restricted.gif"
}
```

### 5. Configurar credenciales

1. En Configuración del proyecto > General
2. En "Tus apps", selecciona la app web
3. Copia la configuración de Firebase
4. Reemplaza las credenciales en `src/firebase.js`

## Instalación

```bash
git clone https://github.com/DevsataAlbo/Evaluacion_modulo_7.git
cd Evaluacion_modulo_7
npm install
```

## Ejecutar en desarrollo

```bash
npm run dev
```

## Compilar para producción

```bash
npm run build
```

## Deploy a Firebase Hosting

### 1. Instalar Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. Login en Firebase

```bash
firebase login
```

### 3. Inicializar Firebase Hosting

```bash
firebase init hosting
```

Selecciona:
- Usa el proyecto existente
- Public directory: `dist`
- Configure as SPA: `Yes`
- Set up automatic builds: `No`

### 4. Compilar y desplegar

```bash
npm run build
firebase deploy --only hosting
```

## Funcionalidades

- Autenticación con Firebase (Email/Password)
- CRUD completo de cursos en Firestore
- Actualización en tiempo real con onSnapshot
- Guards de navegación con Vue Router
- State management con Vuex
- Bootstrap 5 para UI
- Modales de confirmación
- Navbar con logout

## Tecnologías

- Vue 3.4
- Vue Router 4.2
- Vuex 4.1
- Firebase 10.7 (Authentication + Firestore)
- Bootstrap 5.3
- Vite 5.0
