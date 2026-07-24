function TodoItem({ todo, cambiarEstado, eliminarTarea }) {
  const { id, task, completed } = todo;

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center mb-2 shadow-sm rounded">
      <div className="d-flex align-items-center">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => cambiarEstado(id)}
          className="form-check-input me-3 fs-5 cursor-pointer"
        />
        <span
          className={`fs-5 ${
            completed ? "text-decoration-line-through text-muted" : ""
          }`}
        >
          {task}
        </span>
      </div>

      {/* Botón para eliminar la tarea individual */}
      <button
        onClick={() => eliminarTarea(id)}
        className="btn btn-outline-danger btn-sm border-0"
        title="Eliminar tarea"
      >
        🗑️
      </button>
    </li>
  );
}

export default TodoItem;