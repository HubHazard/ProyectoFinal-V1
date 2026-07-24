function TodoItem({ todo, cambiarEstado }) {
  const { id, task, completed } = todo;

  // Función que llama al padre pasando la ID de la tarea
  const fnCambiarEstado = () => {
    cambiarEstado(id);
  };

  return (
    <li className="list-group-item d-flex align-items-center p-3 shadow-sm mb-2 rounded">
      {/* Checkbox de selección */}
      <input 
        type="checkbox" 
        onChange={fnCambiarEstado} 
        checked={completed} 
        className="form-check-input me-3 fs-5"
      />
      
      {/* Texto con estilo de tachado cuando está completada */}
      <span 
        style={{ 
          textDecoration: completed ? 'line-through' : 'none',
          color: completed ? '#6c757d' : '#212529'
        }}
        className="fs-5"
      >
        {task}
      </span>
    </li>
  );
}

export default TodoItem;