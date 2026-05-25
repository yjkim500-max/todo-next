import { getTodos } from '@/app/lib/store'
import TodoForm from '@/app/components/TodoForm'
import TodoItem from '@/app/components/TodoItem'

export default function Home() {
  const todos = getTodos()
  const remaining = todos.filter((t) => !t.completed).length

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">TODO</h1>
        <p className="text-sm text-gray-500 mb-6">
          {todos.length === 0
            ? '할일이 없습니다'
            : `전체 ${todos.length}개 · 남은 항목 ${remaining}개`}
        </p>
        <TodoForm />
        {todos.length > 0 && (
          <ul className="flex flex-col gap-2">
            {todos
              .slice()
              .sort((a, b) => b.createdAt - a.createdAt)
              .map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
          </ul>
        )}
      </div>
    </div>
  )
}
