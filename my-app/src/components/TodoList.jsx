import { Fragment, useState, useRef } from "react";
import { v4 as uuid } from 'uuid';
import TodoItem from "./TodoItem";

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, task: 'Estudiar ...', completed: false },
    { id: 2, task: 'Ordenar ...', completed: true },
    { id: 3, task: 'Hacer las Compras ...', completed: false },

  ]);

  const taskRef = useRef();

  // Función para agregar una nueva tarea desde el input
  const agregarTarea = () => {
    const task = taskRef.current.value;

    if (task === '') return;

    setTodos((prevTodos) => {
      const newTask = {
        id: uuid(),
        task: task,
        completed: false
      };
      return [...prevTodos, newTask];
    });

    // Limpia el input
    taskRef.current.value = '';
  };

  // Función para cambiar el estado (completada / pendiente)
  const cambiarEstadoTarea = (id) => {
    const newTodos = [...todos];
    const todo = newTodos.find((todo) => todo.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      setTodos(newTodos);
    }
  };

  // Cálculo de tareas pendientes
  const cantidadTareasPendientes = () => {
    return todos.filter((todo) => !todo.completed).length;
  };

  // Componente local para el resumen
  const ResumenTareas = () => {
    const pendientes = cantidadTareasPendientes();
    const completadas = todos.length - pendientes;

    return (
      <div className="card my-4 border-info shadow-sm">
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <h5 className="card-title m-0 text-info">Resumen de Tareas</h5>
            <small className="text-muted">
              Tienes <strong>{pendientes}</strong> pendientes y <strong>{completadas}</strong> completadas
            </small>
          </div>
          <span className="badge bg-primary fs-6">
            Total: {todos.length}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="container my-4" style={{ maxWidth: '650px' }}>
      {/* Resumen de Tareas */}
      <ResumenTareas />

      {/* Formulario/Input con useRef */}
      <div className="input-group mb-4 shadow-sm">
        <input 
          ref={taskRef} 
          placeholder='Ingrese una nueva tarea...' 
          className="form-control form-control-lg" 
          type="text" 
        />
        <button onClick={agregarTarea} className='btn btn-primary px-4 fw-bold'>
          + Agregar
        </button>
      </div>

      {/* Listado de tareas */}
      <ul className="list-group">
        {todos.map((todo) => (
          <TodoItem 
            todo={todo} 
            key={todo.id} 
            cambiarEstado={cambiarEstadoTarea} 
          />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;