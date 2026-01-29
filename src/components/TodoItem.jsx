import { memo, useContext, useState } from 'react';
import { TodoContext } from '../context/TodoContext';
import Button from './Button';

const TodoItem = ({ item }) => {
  const { deleteTodo, toggleTodo, editTodo } = useContext(TodoContext);
  const [edit, setEdit] = useState(false);
  const [value, setValue] = useState(item.title);

  const save = () => {
    editTodo(item.id, value);
    setEdit(false);
  };

  return (
    <li className="flex items-center justify-between bg-white rounded-xl shadow-sm px-4 py-3 mb-3">
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={item.isComplated}
          onChange={() => toggleTodo(item.id)}
          className="w-5 h-5 accent-blue-500"
        />

        {edit ? (
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="border px-2 rounded w-full"
          />
        ) : (
          <p className={`${item.isComplated && 'line-through text-gray-400'}`}>
            {item.title}
          </p>
        )}
      </div>

      <div className="flex gap-2">
        {edit ? (
          <Button onClick={save}>Save</Button>
        ) : (
          <Button onClick={() => setEdit(true)}>Edit</Button>
        )}

        <Button
          extraStyle="!bg-red-100 !text-red-600 hover:!bg-red-200"
          onClick={() => deleteTodo(item.id)}
        >
          Delete
        </Button>
      </div>
    </li>
  );
};

export default memo(TodoItem);
