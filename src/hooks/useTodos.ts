import { useState, useEffect } from "react";
import { createTodo, deleteTodo, getAllTodos, updateTodo } from "../services/todo.service";

export default function useTodos() {
    const [userTaskInput, setUserTaskInput] = useState("");
    const [userTaskEditInput, setUserTaskEditInput] = useState("");
    const [todoData, setTodoData] = useState<{ _id: string, taskName: string }[]>([]);
    const [editIndex, setEditIndex] = useState<null | number>(null);

    const handleGetAllTodo = async () => {
        try {
            const resp = await getAllTodos();
            setTodoData(resp?.data?.data || []);
        } catch (error) {
            alert(error);
        }
    };

    const handleCreateTodo = async () => {
        try {
            const resp = await createTodo({ taskName: userTaskInput });
            alert(resp?.data?.message);
            setUserTaskInput("");
            handleGetAllTodo();
        } catch (error) {
            alert(error);
        }
    };

    const handleUpdateTodo = async (id: string, name: string) => {
        try {
            const resp = await updateTodo(id, { taskName: name });
            alert(resp?.data?.message);
            setEditIndex(null);
            handleGetAllTodo();
        } catch (error) {
            alert(error);
        }
    };


    const handleDeleteTodo = async (id: string) => {
        try {
            const resp = await deleteTodo(id);
            alert(resp?.data?.message);
            handleGetAllTodo();
        } catch (error) {
            alert(error);
        }
    };

    const handleEdit = (idx: number, name: string) => {
        setEditIndex(idx);
        setUserTaskEditInput(name);
    }

    useEffect(() => {
        handleGetAllTodo();
    }, [])


    return {
        userTaskInput,
        setUserTaskInput,
        handleCreateTodo,
        todoData,
        handleUpdateTodo,
        handleDeleteTodo,
        handleEdit,
        editIndex,
        userTaskEditInput, setUserTaskEditInput
    }
}
