import { Link } from 'react-router-dom';
import { useItems } from '@/app/contexts/ItemContext';
import { Package, Plus, List, TrendingUp } from 'lucide-react';

export function MainPage() {
  const { items } = useItems();

  const totalItems = items.length;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const stats = [
    { label: '총 물품 종류', value: totalItems, icon: Package, color: 'bg-blue-500' },
    { label: '총 수량', value: totalQuantity, icon: List, color: 'bg-green-500' },
    { label: '총 가치', value: `₩${totalValue.toLocaleString()}`, icon: TrendingUp, color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="text-4xl mb-2">물품 목록 관리</h1>
          <p className="text-gray-600">효율적인 재고 관리 시스템</p>
        </div>

        {/* 통계 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                  <p className="text-2xl">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 액션 버튼 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/list"
            className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow border-2 border-transparent hover:border-blue-500"
          >
            <div className="flex items-center mb-4">
              <List className="w-10 h-10 text-blue-500 mr-4" />
              <h2 className="text-2xl">목록 화면</h2>
            </div>
            <p className="text-gray-600">전체 물품 목록을 조회하고 관리합니다</p>
          </Link>

          <Link
            to="/create"
            className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow border-2 border-transparent hover:border-green-500"
          >
            <div className="flex items-center mb-4">
              <Plus className="w-10 h-10 text-green-500 mr-4" />
              <h2 className="text-2xl">목록 등록</h2>
            </div>
            <p className="text-gray-600">새로운 물품을 등록합니다</p>
          </Link>
        </div>

        {/* 최근 등록 물품 */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl mb-4">최근 등록 물품</h2>
          <div className="space-y-3">
            {items.slice(-3).reverse().map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-600">{item.category}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">₩{item.price.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">수량: {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
