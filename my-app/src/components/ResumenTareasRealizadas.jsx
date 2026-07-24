function ResumenTareasRealizadas({ total, completadas }) {
  const porcentaje = total > 0 ? Math.round((completadas / total) * 100) : 0;
  const pendientes = total - completadas;

  // Lógica para determinar el mensaje según las tareas pendientes
  const obtenerMensaje = () => {
    if (total === 0) {
      return "No tienes tareas registradas actualmente.";
    }
    if (pendientes === 0) {
      return "¡Felicitaciones, has logrado realizar todas tus tareas con éxito!";
    }
    if (pendientes === 1) {
      return "¡Te queda solo 1 tarea por realizar!";
    }
    return (
      <>
        Has completado <strong>{completadas}</strong> de <strong>{total}</strong> tareas
      </>
    );
  };

  return (
    <div className={`card my-4 border-${pendientes === 0 ? 'success' : 'info'} shadow-sm`}>
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <h5 className={`card-title m-0 text-${pendientes === 0 ? 'success' : 'info'}`}>
            Resumen de Progreso
          </h5>
          <small className="text-muted fs-6">
            {obtenerMensaje()}
          </small>
        </div>
        <span className={`badge bg-${pendientes === 0 ? 'success' : 'info'} fs-6 text-dark`}>
          {porcentaje}% completado
        </span>
      </div>
    </div>
  );
}

export default ResumenTareasRealizadas;