import { Fragment, useState, useRef } from "react";
import { v4 as uuid } from 'uuid';
import TodoItem from "./TodoItem";
import ResumenTareasRealizadas from "./ResumenTareasRealizadas";

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, task: 'Compras Supermercado', completed: false },
    { id: 2, task: 'Pago de Gastos Comunes', completed: true },
    { id: 3, task: 'Hacer Ejercicios', completed: false },
  ]);

  const taskRef = useRef();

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

    taskRef.current.value = '';
  };

  const cambiarEstadoTarea = (id) => {
    const newTodos = [...todos];
    const todo = newTodos.find((todo) => todo.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      setTodos(newTodos);
    }
  };

  // Función para eliminar una tarea individual
  const eliminarTarea = (id) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };

  // Función para borrar todas las tareas
  const limpiarTodas = () => {
    setTodos([]);
  };

  const completadas = todos.filter((todo) => todo.completed).length;

  return (
    <div className="container my-4" style={{ maxWidth: '650px' }}>
      <ResumenTareasRealizadas total={todos.length} completadas={completadas} />

      {/* Formulario / Input */}
      <div className="input-group mb-3 shadow-sm">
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

      {/* Botón para vaciar la lista completa */}
      {todos.length > 0 && (
        <div className="d-flex justify-content-end mb-3">
          <button onClick={limpiarTodas} className="btn btn-outline-danger btn-sm">
            🗑️ Vaciar lista completa
          </button>
        </div>
      )}

      {/* Listado de tareas */}
      <ul className="list-group">
        {todos.map((todo) => (
          <TodoItem 
            key={todo.id} 
            todo={todo} 
            cambiarEstado={cambiarEstadoTarea} 
            eliminarTarea={eliminarTarea} 
          />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;