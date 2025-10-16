"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { getTodo, editTodos, uploadImage, deleteTodo } from "../api";
import { useRef, useEffect } from "react";
import Image from "next/image";
import Button from "../components/Button";
import { useForm } from "react-hook-form";

export default function TodoDetail() {
  const router = useRouter();
  const { todoId } = useParams();
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["todo", todoId],
    queryFn: () => getTodo(Number(todoId)),
  });

  const { register, setValue, watch, getValues } = useForm();

  const isCompleted = watch("isCompleted");
  const imageUrl = watch("imageUrl");
  const name = watch("name");
  const memo = watch("memo");

  const hasChanges =
    data &&
    (isCompleted !== data.isCompleted ||
      name !== data.name ||
      memo !== (data.memo || "") ||
      imageUrl !== (data.imageUrl || ""));

  useEffect(() => {
    if (data) {
      setValue("isCompleted", data.isCompleted);
      setValue("name", data.name);
      setValue("memo", data.memo || "");
      setValue("imageUrl", data.imageUrl || "");
    }
  }, [data, setValue]);

  const editMutation = useMutation({
    mutationFn: ({ id, body }: { id: number; body: Record<string, any> }) =>
      editTodos(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todo", todoId] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      router.push("/");
    },
  });

  const handleToggleComplete = () => {
    setValue("isCompleted", !isCompleted);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const result = await uploadImage(file);
      setValue("imageUrl", result.url);
      console.log("이미지 URL 획득:", result.url);
    } catch (error) {
      console.error("업로드 실패:", error);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const onSubmit = () => {
    const formData = getValues();
    console.log("수정 완료:", formData);
    editMutation.mutate({
      id: Number(todoId),
      body: {
        isCompleted: formData.isCompleted,
        name: formData.name,
        imageUrl: formData.imageUrl || null,
        memo: formData.memo || null,
      },
    });
    queryClient.invalidateQueries({ queryKey: ["todos"] });
    router.push("/");
  };

  if (isLoading) return <p>로딩 중...</p>;
  if (isError) return <p>에러 발생!</p>;

  return (
    <div className="flex flex-col gap-4 max-w-5xl mx-auto p-4">
      {/* 제목 입력 */}
      <div
        className={`flex gap-3 items-center justify-center border-2 rounded-3xl px-6 py-4 ${
          isCompleted ? "bg-system-violet-1" : ""
        }`}
      >
        {isCompleted ? (
          <Image
            {...register("isCompleted")}
            src="/done-icon.png"
            alt="done"
            width={32}
            height={32}
            onClick={handleToggleComplete}
            className="hover:scale-110 hover:cursor-pointer transition-transform duration-200"
          />
        ) : (
          <Image
            {...register("isCompleted")}
            src="/todo-icon.png"
            alt="todo"
            width={32}
            height={32}
            onClick={handleToggleComplete}
            className="hover:scale-110 hover:cursor-pointer transition-transform duration-200"
          />
        )}
        <input
          {...register("name")}
          type="text"
          defaultValue={data?.name}
          className="flex-grow outline-none underline"
          placeholder="todo를 입력해주세요."
        />
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        {/* 이미지 업로드 영역 */}
        <div className="flex-1 h-80 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center bg-gray-50 relative">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt="todo"
              className="h-80 object-contain rounded-2xl"
            />
          ) : (
            <div className="flex items-center justify-center h-80 ">
              <Image src="/img.png" alt="img" width={60} height={60} />
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />

          <div className="absolute bottom-4 right-4">
            <Button
              text="✏️"
              className="!w-12 hover:bg-system-black-3"
              onClick={handleButtonClick}
            />
          </div>
        </div>

        {/* Memo 영역 */}
        <div className="w-full lg:w-100 h-80 p-4 rounded-2xl relative overflow-hidden">
          <Image
            src="/memo.png"
            alt="memo background"
            fill
            className="object-cover"
          />
          <div className="relative z-10">
            <div className="text-system-amber font-semibold mb-2 text-center">
              Memo
            </div>
            <textarea
              {...register("memo")}
              placeholder="메모를 입력해주세요."
              className="w-full h-64 bg-transparent outline-none resize-none text-sm"
            />
          </div>
        </div>
      </div>

      {/* 버튼 */}
      <div className="flex justify-center lg:justify-end gap-3">
        <Button
          text="✓ 수정 완료"
          className={`${
            hasChanges
              ? "bg-system-lime hover:bg-lime-200"
              : "bg-system-black-2 hover:bg-system-black-3 disabled:cursor-not-allowed"
          }`}
          onClick={onSubmit}
          disabled={!hasChanges}
        />
        <Button
          text="✕ 삭제하기"
          className="bg-system-rose text-system-black-1 hover:bg-red-400"
          onClick={() => {
            deleteMutation.mutate(Number(todoId));
          }}
        />
      </div>
    </div>
  );
}
