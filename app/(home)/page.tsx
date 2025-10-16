import AddTodo from "./AddTodo";
import TodoList from "./TodoList";

export default function Home() {
  return (
    <div className="flex flex-col gap-3">
      <AddTodo />
      <TodoList />
    </div>
  );
}
