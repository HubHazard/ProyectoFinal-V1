# Aplicación Lista de Tareas 

Aplicación web interactiva para la gestión dinámica de tareas diarias, desarrollada con **React** y **Vite**, e integrada con **Bootstrap 5** para un diseño adaptativo y moderno.

---

## 🛠️ Tecnologías Utilizadas

* **React**: Librería de JavaScript para la construcción de la interfaz por componentes.
* **Vite**: Herramienta de desarrollo y empaquetado ultra rápida.
* **Bootstrap 5**: Framework CSS para estilos, tarjetas, insignias y botones adaptativos.
* **UUID**: Librería para la generación de identificadores únicos para cada tarea.

---

## 📁 Estructura del Proyecto

```text
src/
├── components/
│   ├── ResumenTareasRealizadas.jsx  # Muestra el estado del progreso y mensajes dinámicos
│   ├── TodoFooter.jsx               # Pie de página de la aplicación
│   ├── TodoHeader.jsx               # Encabezado principal de la app
│   ├── TodoItem.jsx                 # Componente individual de tarea (checkbox + botón borrar)
│   └── TodoList.jsx                 # Lógica principal, estados, formulario e integración
├── App.jsx                          # Componente contenedor principal
├── main.jsx                         # Punto de entrada a la aplicación React
└── index.html                       # Documento HTML base con estilos de Bootstrap