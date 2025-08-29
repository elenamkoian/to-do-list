import { ToDoItem } from "./ToDoItem";

export const List = ({ items, onDelete, onComplete, activeFilter }) => {
  let itemsToRender;
  if(activeFilter == 'active') {
    itemsToRender = items.filter((todo) => !todo.completed);
  } else if (activeFilter == 'completed') {
    itemsToRender = items.filter((todo) => todo.completed);
  } else {
    itemsToRender = items;
  }

  return <>
    <div className="list">
      {
        itemsToRender.map((todo) => <ToDoItem key={todo.id} todo={todo} onDelete={onDelete} onComplete={onComplete} />)
      }
    </div>
  </>
}