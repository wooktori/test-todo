interface IForm {
  todo: string;
}

const api = "https://assignment-todolist-api.vercel.app/api/wook";

export const addTodo = async (data: IForm) => {
  const res = await fetch(`${api}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: data.todo }),
  });
  if (!res.ok) throw new Error("Todo 추가 실패");
  return res.json();
};

export const getTodos = async () => {
  const res = await fetch(`${api}/items`);
  if (!res.ok) throw new Error("TodoList 불러오기 실패");
  return res.json();
};

export const getTodo = async (id: number) => {
  const res = await fetch(`${api}/items/${id}`);
  if (!res.ok) throw new Error("Todo 불러오기 실패");
  return res.json();
};

export const editTodos = async (id: number, body: Record<string, any>) => {
  const res = await fetch(`${api}/items/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Todo 상태변경 실패");
  return res.json();
};

export const deleteTodo = async (id: number) => {
  const res = await fetch(`${api}/items/${id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) throw new Error("Todo 삭제 실패");
  return res.json();
};

export const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${api}/images/upload`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("이미지 업로드 실패");
  return res.json();
};
