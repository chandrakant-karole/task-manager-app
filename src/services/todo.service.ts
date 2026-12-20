import axiosInstance from "../axios-instance";

export async function getAllTodos() {
    return await axiosInstance.get("/todo/all");
}

export async function createTodo(data: { taskName: string }) {
    return await axiosInstance.post("/todo/create", data);
}

export async function updateTodo(id: string, data: { taskName: string }) {
    return await axiosInstance.put(`/todo/update/${id}`, data);
}

export async function deleteTodo(id:string){
    return await axiosInstance.delete(`/todo/delete/${id}`);
}