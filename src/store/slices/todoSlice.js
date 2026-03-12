import { createSlice } from '@reduxjs/toolkit'

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    todos: [],
  },
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({
        id: Date.now(),
        title: action.payload.title,
        description: action.payload.description,
        completed: false,
      })
    },
    updateTodo: (state, action) => {
      const index = state.todos.findIndex(t => t.id === action.payload.id)
      if (index !== -1) {
        state.todos[index] = action.payload
      }
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter(t => t.id !== action.payload)
    },
    toggleTodo: (state, action) => {
      const todo = state.todos.find(t => t.id === action.payload)
      if (todo) todo.completed = !todo.completed
    }
  }
})

export const { addTodo, updateTodo, deleteTodo, toggleTodo } = todoSlice.actions
export default todoSlice.reducer