"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { getTodos } from "../api";
import Todo from "../components/Todo";

interface Todo {
  id: number;
  name: string;
  isCompleted: boolean;
}

// 메인페이지에서의 todolist 컴포넌트
export default function TodoList() {
  const { data, isLoading, isError } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  if (isLoading) return <p>로딩 중...</p>;
  if (isError) return <p>에러 발생!</p>;

  const completed = data?.filter((todo) => todo.isCompleted);
  const notCompleted = data?.filter((todo) => !todo.isCompleted);

  return (
    <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-3">
      <div className="flex flex-col gap-3 w-full lg:w-1/2">
        <Image src="/todo.png" alt="todo" width={97} height={36} />
        <ul className="flex flex-col gap-2">
          {notCompleted?.map((todo) => (
            <div key={todo.id}>
              <Todo {...todo} />
            </div>
          ))}
          {notCompleted?.length === 0 && (
            <div className="flex flex-col items-center">
              <Image
                src={"/todo-empty.png"}
                alt={"todo"}
                width={240}
                height={240}
                className="hidden md:block"
              />
              <Image
                src={"/todo-empty.png"}
                alt={"todo"}
                width={120}
                height={120}
                className="md:hidden"
              />
              <p className="text-system-black-4">할 일이 없어요.</p>
              <p className="text-system-black-4">TODO를 새롭게 추가해주세요!</p>
            </div>
          )}
        </ul>
      </div>
      <div className="flex flex-col gap-3 w-full lg:w-1/2">
        <Image src="/done.png" alt="todo" width={97} height={36} />
        <ul className="flex flex-col gap-2">
          {completed?.map((todo) => (
            <Todo {...todo} key={todo.id} />
          ))}
          {completed?.length === 0 && (
            <div className="flex flex-col items-center">
              <Image
                src={"/done-empty.png"}
                alt={"done"}
                width={240}
                height={240}
                className="hidden md:block"
              />
              <Image
                src={"/done-empty.png"}
                alt={"done"}
                width={120}
                height={120}
                className="md:hidden"
              />
              <p className="text-system-black-4">아직 다 한 일이 없어요.</p>
              <p className="text-system-black-4">해야 할 일을 체크해보세요!</p>
            </div>
          )}
        </ul>
      </div>
    </div>
  );
}
