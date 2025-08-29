import { useState } from "react"
import { AddToDo } from "./AddToDo"
import {List } from "./List";
import {ToDoFilter } from "./ToDoFilter";

export const ToDoList = () => {
  const [todos, seTodos] = useState([
    {id: 101, text: "Read a book", completed: false},
    {id: 102, text: "Do workout", completed: true},
    {id: 103, text: "Listen to the music ", completed: false},
    {id: 104, text: "Do homework", completed: false},
  ]);

  const [activeFilter, setActiveFilter] = useState("all");

  const handleAdd = (text) => {
    seTodos([{ text, completed: false, id: Date.now() }, ...todos]);
  }

  const handleDelete = (id) => {
    seTodos(todos.filter(todo => todo.id != id));
  }

  const handleComplete = (id) => {
    seTodos(todos.map(todo => todo.id != id ? todo : { ...todo, completed: !todo.completed } ));
  }

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  }

  return <>
    <AddToDo onAdd={handleAdd} />
    <ToDoFilter activeFilter={activeFilter} onFilerChange={handleFilterChange} />
    <List activeFilter={activeFilter} items={todos} onDelete={handleDelete} onComplete={handleComplete} />
  </>
}