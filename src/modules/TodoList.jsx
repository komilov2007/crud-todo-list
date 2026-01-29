import { memo, useContext } from 'react';
import { TodoContext } from '../context/TodoContext';
import TodoItem from '../components/TodoItem';

const TodoList = () => {
  const { todos } = useContext(TodoContext);

  return (
    <ul className="w-[60%] mx-auto">
      {todos.map((item) => (
        <TodoItem key={item.id} item={item} />
      ))}
    </ul>
  );
};

export default memo(TodoList);
