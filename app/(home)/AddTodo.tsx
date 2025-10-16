"use client";
import { useForm } from "react-hook-form";
import { addTodo } from "../api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Button from "../components/Button";

interface IForm {
  todo: string;
}

// todo를 추가하는 컴포넌트
export default function AddTodo() {
  const { register, handleSubmit, reset } = useForm<IForm>();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      reset();
    },
    onError: (error) => {
      console.error(error);
      alert("Todo 추가 실패.");
    },
  });

  const onSubmit = (data: IForm) => {
    mutation.mutate(data);
  };

  return (
    <form className="flex gap-2 mb-5" onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register("todo", { required: true })}
        placeholder="할 일을 입력해주세요."
        className="w-full border-2 rounded-full p-2 pl-5 bg-system-black-2 border-r-4 border-b-4 focus:bg-system-violet-1"
      />
      <Button
        text="+ 추가하기"
        className="hidden md:block bg-system-black-2 hover:bg-system-violet-1"
      />
      <Button
        text="+"
        className="block md:hidden !w-12 bg-system-black-2 hover:bg-system-violet-1"
      />
    </form>
  );
}
