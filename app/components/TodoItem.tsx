'use client'

import { useTransition } from 'react'
import { toggleTodoAction, deleteTodoAction } from '@/app/actions'
import type { Todo } from '@/app/lib/store'

export default function TodoItem({ todo }: { todo: Todo }) {
  const [isPending, startTransition] = useTransition()

  return (
    <li className={`flex items-center gap-3 p-3 rounded-lg border ${isPending ? 'opacity-50' : ''} ${todo.completed ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-300'}`}>
      <form action={(formData) => startTransition(() => toggleTodoAction(formData))}>
        <input type="hidden" name="id" value={todo.id} />
        <button
          type="submit"
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${todo.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-400 hover:border-blue-500'}`}
        >
          {todo.completed && <span className="text-xs">✓</span>}
        </button>
      </form>
      <span className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
        {todo.text}
      </span>
      <form action={(formData) => startTransition(() => deleteTodoAction(formData))}>
        <input type="hidden" name="id" value={todo.id} />
        <button
          type="submit"
          className="text-gray-400 hover:text-red-500 transition-colors text-sm px-2"
        >
          삭제
        </button>
      </form>
    </li>
  )
}
