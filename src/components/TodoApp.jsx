import { TodoItem } from "./TodoItem"
import { useState } from "react"
import { useTodoStore } from "./useTodoStore"

export function TodoApp() {
    const [text, setText] = useState('')
    const [filter, setFilter] = useState('all')
    const { addTodo, todos } = useTodoStore()

    const handleAdd = () => {
        if (text.trim()) {
            addTodo(text.trim())
            setText('')
        }
    }

    console.log(todos);

    const filteredTodos = todos.filter((todo) => {
        if (filter === "active") return !todo.done
        if (filter === "done") return todo.done
        return true
    })

    return (
        <div>
            <h1>Todo List</h1>

            <div>
                <input
                    type="text"
                    placeholder="Новая задача..."
                    onChange={(e) => setText(e.target.value)}
                    value={text}
                    onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                />
                <button
                    onClick={handleAdd}
                >
                    Добавить задачу
                </button>
            </div>
            {todos.length !== 0 && (
                <div>
                    <button
                        onClick={() => setFilter("all")}
                    >
                        Все задачи
                    </button>
                    <button
                        onClick={() => setFilter("active")}
                    >
                        Активные
                    </button>
                    <button
                        onClick={() => setFilter("done")}
                    >
                        Выполненные
                    </button>
                </div>
            )}
            <div>
                {todos.length === 0 && (
                    <p>Список задач пуст</p>
                )}
                {filteredTodos.map((todo) => (
                    <TodoItem key={todo.id} todo={todo} />
                ))}
            </div>
        </div>
    )
}