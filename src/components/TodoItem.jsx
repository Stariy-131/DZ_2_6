import { useState } from "react"
import { useTodoStore } from "./useTodoStore"

export function TodoItem({ todo }) {

    const { editTodo, toggle, removeTodo } = useTodoStore()
    const [isEditing, setEditing] = useState(false)
    const [text, setText] = useState(todo.text)

    const save = () => {
        editTodo(todo.id, text)
        setEditing(false)
    }

    return (
        <div>
            <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggle(todo.id)}
            />

            {isEditing ? (
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onBlur={() => save()}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") save();
                    }}
                    autoFocus
                />
            ) : (
                <span onDoubleClick={() => setEditing(true)}>
                    {text}
                </span>
            )}
            {/* <span>{todo.text}</span> */}
            <button onClick={() => removeTodo(todo.id)}>x</button>
        </div>
    )
}