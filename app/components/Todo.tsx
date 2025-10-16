import { useMutation, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { editTodos } from "../api";

interface Todo {
  id: number;
  name: string;
  isCompleted: boolean;
}

// todo 컴포넌트
export default function Todo({ id, name, isCompleted }: Todo) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const editMutation = useMutation({
    mutationFn: ({ id, body }: { id: number; body: Record<string, any> }) =>
      editTodos(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    editMutation.mutate({ id, body: { isCompleted: !isCompleted } });
  };

  return (
    <>
      {isCompleted ? (
        <li
          key={id}
          className="border-2 rounded-full px-4 py-2 flex gap-3 items-center bg-system-violet-1 hover:cursor-pointer hover:bg-system-black-2 transition"
          onClick={() => router.push(`/${id}`)}
        >
          <Image
            src="/done-icon.png"
            alt="done"
            width={32}
            height={32}
            onClick={handleToggle}
            className="hover:scale-110 transition-transform duration-200"
          />
          <p className="line-through">{name}</p>
        </li>
      ) : (
        <li
          className="border-2 rounded-full px-4 py-2 flex gap-3 items-center hover:cursor-pointer hover:bg-system-black-2 transition"
          onClick={() => router.push(`/${id}`)}
        >
          <Image
            src="/todo-icon.png"
            alt="todo"
            width={32}
            height={32}
            onClick={handleToggle}
            className="hover:scale-110 transition-transform duration-200"
          />
          <p>{name}</p>
        </li>
      )}
    </>
  );
}
