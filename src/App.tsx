import './App.css'
import useTodos from './hooks/useTodos'

function App() {
  const {
    setUserTaskInput,
    userTaskInput,
    handleCreateTodo,
    todoData,
    handleUpdateTodo,
    handleDeleteTodo,
    handleEdit,
    editIndex,
    userTaskEditInput, setUserTaskEditInput
  } = useTodos();

  return (
    <>
      <h2>Todo App</h2>
      <section>
        <label htmlFor="task" style={{ display: "block" }}>Add New Task</label>
        <input id="task" type="text" placeholder='your task here...' value={userTaskInput}
          onChange={(e) => setUserTaskInput(e.target.value)} />
        <button onClick={handleCreateTodo}>Add</button>

        <ul>
          {
            todoData.map((item, index) => (
              <li key={item?.taskName + index}>
                {
                  editIndex === index ?
                    <input type="text" placeholder='update task here...' value={userTaskEditInput}
                      onChange={(e) => setUserTaskEditInput(e.target.value)} />
                    :
                    <span>{item?.taskName || "NA"}</span>
                }
                {
                  editIndex === index ?
                    <button type='button' onClick={() => handleUpdateTodo(item?._id, userTaskEditInput)}>update</button>
                    : <>
                      <button type='button' onClick={() => handleEdit(index, item?.taskName)}>edit</button>
                      <button type='button' onClick={() => handleDeleteTodo(item?._id)}>delete</button>
                    </>
                }
              </li>
            ))
          }
        </ul>
      </section>
    </>
  )
}

export default App
