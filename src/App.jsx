import TodoProvider from './context/TodoContext';
import TodoForm from './modules/TodoForm';
import TodoList from './modules/TodoList';

const App = () => {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 p-6">
        <TodoForm />
        <TodoList />
      </div>
    </TodoProvider>
  );
};

export default App;
