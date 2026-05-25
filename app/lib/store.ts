export type Todo = {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

declare global {
  // eslint-disable-next-line no-var
  var __todos: Todo[] | undefined
}

if (!global.__todos) {
  global.__todos = []
}

export function getTodos(): Todo[] {
  return global.__todos!
}

export function addTodo(text: string): void {
  global.__todos!.push({
    id: crypto.randomUUID(),
    text,
    completed: false,
    createdAt: Date.now(),
  })
}

export function toggleTodo(id: string): void {
  const todo = global.__todos!.find((t) => t.id === id)
  if (todo) todo.completed = !todo.completed
}

export function deleteTodo(id: string): void {
  global.__todos = global.__todos!.filter((t) => t.id !== id)
}
