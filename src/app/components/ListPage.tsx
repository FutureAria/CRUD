import { Link } from 'react-router-dom';
import { useItems } from '@/app/contexts/ItemContext';
import { Edit, Trash2, Home, Plus } from 'lucide-react';

export function ListPage() {
  const { items, deleteItem } = useItems();

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`"${name}" 물품을 삭제하시겠습니까?`)) {
      deleteItem(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl mb-2">물품 목록</h1>
            <p className="text-gray-600">총 {items.length}개의 물품이 등록되어 있습니다</p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              <Home className="w-5 h-5" />
              메인
            </Link>
            <Link
              to="/create"
              className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <Plus className="w-5 h-5" />
              물품 등록
            </Link>
          </div>
        </div>

        {/* 테이블 */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-4 text-left">물품명</th>
                <th className="px-6 py-4 text-left">카테고리</th>
                <th className="px-6 py-4 text-right">수량</th>
                <th className="px-6 py-4 text-right">가격</th>
                <th className="px-6 py-4 text-right">총액</th>
                <th className="px-6 py-4 text-center">관리</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    등록된 물품이 없습니다
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">{item.name}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">{item.quantity.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right">₩{item.price.toLocaleString()}</td>
                    <td className="px-6 py-4 text-right font-semibold">
                      ₩{(item.price * item.quantity).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <Link
                          to={`/edit/${item.id}`}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="수정"
                        >
                          <Edit className="w-5 h-5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(item.id, item.name)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="삭제"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
