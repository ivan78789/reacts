import { useEffect, useState } from 'react';
import Button from './components/Button';
import './index.css';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('my-todo-list');
    return saved ? JSON.parse(saved) : [];
  });
  const [value, setValue] = useState('');
  const [editId, setEditId] = useState(null);
  const [updateTitle, setUpdateTitle] = useState('');
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

const limit = 5;

const filteredTasks = tasks.filter((t) => {
  if (filter === 'completed') return t.completed;
  if (filter === 'active') return !t.completed;
  return true;
});
  
const totalPage = Math.ceil(filteredTasks.length / limit);
const lastIndex = currentPage * limit;
const firstIndex = lastIndex - limit;
const currenttasks = filteredTasks.slice(firstIndex, lastIndex);
 useEffect(() => {
   localStorage.setItem('my-todo-list', JSON.stringify(tasks));
 }, [tasks]);
  
  const createTask = (e) => {
    e.preventDefault();
    if (!value) return;
    const newTask = {
      id: crypto.randomUUID(),
      title: value,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setValue('');
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const saveTaskUpdate = () => {
    setTasks(
      tasks.map((t) => (t.id === editId ? { ...t, title: updateTitle } : t)),
    );
    setEditId(null);
    setUpdateTitle('');
  };
  const toggleTasks = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
}
  return (
    <div className="app-container">
      <form className="todo-form" onSubmit={createTask}>
        <input
          className="todo-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Напиши задачу..."
        />
        <Button variable="create">Добавить</Button>
      </form>

      <div className="filter-btns">
        <button
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'active' : ''}>
          Все
        </button>
        <button
          onClick={() => setFilter('active')}
          className={filter === 'active' ? 'active' : ''}>
          Выполняется
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={filter === 'completed' ? 'active' : ''}>
          Выполнено
        </button>
      </div>

      <div className="todo-stats">Всего: {tasks.length}</div>

      <ul className="task-list">
        {currenttasks.map((task) => (
          <li key={task.id} className="task-item">
            {editId === task.id ? (
              <input
                className="edit-input"
                value={updateTitle}
                onChange={(e) => setUpdateTitle(e.target.value)}
              />
            ) : (
              <span className={`task-text ${task.completed ? 'done' : ''}`}>
                {task.title}
              </span>
            )}

            <div className="task-btns">
              <Button
                variable={task.completed ? 'notСompleted' : 'completed'}
                onClick={() => toggleTask(task.id)}>
                {task.completed ? 'Вернуть' : 'Готово'}
              </Button>

              {editId === task.id ? (
                <Button variable="create" onClick={saveTaskUpdate}>
                  ОК
                </Button>
              ) : (
                <Button
                  variable="update"
                  onClick={() => {
                    setEditId(task.id);
                    setUpdateTitle(task.title);
                  }}>
                  Редактировать
                </Button>
              )}

              <Button variable="delete" onClick={() => deleteTask(task.id)}>
                Удалить
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}>
          Назад
        </button>
        <span>
          {currentPage} / {totalPage || 1}
        </span>
        <button
          disabled={currentPage === totalPage || totalPage === 0}
          onClick={() => setCurrentPage(currentPage + 1)}>
          Вперед
        </button>
      </div>
    </div>
  );
}