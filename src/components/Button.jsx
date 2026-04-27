export default function Button({ children, onClick, variable }) {
  const variant = {
    create: 'bg-primary',
    update: 'bg-secondary',
    delete: 'bg-danger',
    completed: 'bg-completed',
    notСompleted: 'bg-nCompleted',
  };

  return (
    <button className={`btn ${variant[variable]}`} onClick={onClick}>
      {children}
    </button>
  );
}
