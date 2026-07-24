import TodoHeader from './components/TodoHeader';
import TodoList from './components/TodoList';
import TodoFooter from './components/TodoFooter';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* Componente Header */}
      <TodoHeader />

      {/* Contenido principal */}
      <main className="flex-grow-1">
        <TodoList />
      </main>

      {/* Componente Footer */}
      <TodoFooter />
    </div>
  );
}

export default App;