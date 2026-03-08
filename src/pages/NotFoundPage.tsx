import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 text-center px-4">
      <p className="text-5xl">🌸</p>
      <h1 className="text-xl font-bold text-gray-700">ページが見つかりません</h1>
      <Link to="/oshi" className="text-sm text-oshi-pink underline">
        トップへ戻る
      </Link>
    </div>
  )
}
