export const ToDoItem = ({ todo, onDelete, onComplete }) => {
  return <div className={todo.completed ? "done" : ""}>
    <p className="text">{todo.text}</p>
    <div className='buttons-container'>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
      <button onClick={() => onComplete(todo.id)}>{todo.completed ? 'Cancel' : ' Complete'}</button>
    </div>
  </div>
}