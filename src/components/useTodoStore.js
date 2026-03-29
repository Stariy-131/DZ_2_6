import { create } from "zustand";


export const useTodoStore = create((set) => ({
    todos: [],
    addTodo: (text) => 
        set((state) => ({ 
            todos: [...state.todos, { text: text, done: false, id: Date.now() }] 
        })
    ),

    editTodo: (id, newText) =>
        set((state) => ({ 
            todos: state.todos.map((t) =>
                t.id === id ? { ...t, text: newText } : t
            )
        })
    ),

    toggle: (id) =>
        set((state) => ({ 
            todos: state.todos.map((t) => 
                t.id === id ? { ...t, done: !t.done } : t
            )
        })
    ),

    removeTodo: (id) => 
        set((state) => ({ 
            todos: state.todos.filter((t) => t.id !== id) 
        })
    ),
}));
