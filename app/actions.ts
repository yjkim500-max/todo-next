'use server'

import { revalidatePath } from 'next/cache'
import { addTodo, toggleTodo, deleteTodo } from '@/app/lib/store'

export async function addTodoAction(formData: FormData) {
  const text = formData.get('text')
  if (typeof text !== 'string' || !text.trim()) return
  addTodo(text.trim())
  revalidatePath('/')
}

export async function toggleTodoAction(formData: FormData) {
  const id = formData.get('id')
  if (typeof id !== 'string') return
  toggleTodo(id)
  revalidatePath('/')
}

export async function deleteTodoAction(formData: FormData) {
  const id = formData.get('id')
  if (typeof id !== 'string') return
  deleteTodo(id)
  revalidatePath('/')
}
