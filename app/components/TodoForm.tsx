'use client'

import { useRef, useTransition } from 'react'
import { addTodoAction } from '@/app/actions'

export default function TodoForm() {
  const ref = useRef<HTMLFormElement>(null)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      await addTodoAction(formData)
      ref.current?.reset()
    })
  }

  return (
    <form ref={ref} action={handleSubmit} className="flex gap-2 mb-6">
      <input
        name="text"
        type="text"
        placeholder="새 할일을 입력하세요"
        required
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        disabled={isPending}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors"
      >
        {isPending ? '추가 중...' : '추가'}
      </button>
    </form>
  )
}
