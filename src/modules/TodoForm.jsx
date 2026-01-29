import { memo, useContext, useState } from 'react';
import { TodoContext } from '../context/TodoContext';

const TodoForm = () => {
  const { addTodo } = useContext(TodoContext);
  const [value, setValue] = useState('');

  const submit = (e) => {
    e.preventDefault();
    addTodo(value);
    setValue('');
  };

  return (
    <form onSubmit={submit} className="w-[60%] mx-auto flex gap-2 mb-6">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="flex-1 px-4 py-2 rounded-lg border"
        placeholder="New todo..."
      />
      <button className="bg-blue-500 text-white px-4 rounded-lg">Add</button>
    </form>
  );
};

export default memo(TodoForm);
