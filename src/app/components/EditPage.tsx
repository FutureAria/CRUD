import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useItems } from '@/app/contexts/ItemContext';
import { Home, List, Save } from 'lucide-react';

export function EditPage() {
  const { id } = useParams<{ id: string }>();
  const { updateItem, getItemById } = useItems();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: 0,
    price: 0,
  });

  useEffect(() => {
    if (id) {
      const item = getItemById(id);
      if (item) {
        setFormData({
          name: item.name,
          category: item.category,
          quantity: item.quantity,
          price: item.price,
        });
      } else {
        alert('물품을 찾을 수 없습니다');
        navigate('/list');
      }
    }
  }, [id, getItemById, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'quantity' || name === 'price' ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.category) {
      alert('물품명과 카테고리를 입력해주세요');
      return;
    }

    if (formData.quantity <= 0 || formData.price <= 0) {
      alert('수량과 가격은 0보다 커야 합니다');
      return;
    }

    if (id) {
      updateItem(id, formData);
      alert('물품이 수정되었습니다');
      navigate('/list');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl mb-2">물품 수정</h1>
            <p className="text-gray-600">물품 정보를 수정합니다</p>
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
              to="/list"
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <List className="w-5 h-5" />
              목록
            </Link>
          </div>
        </div>

        {/* 폼 */}
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm mb-2">
                  물품명 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="물품명을 입력하세요"
                  required
                />
              </div>

              <div>
                <label htmlFor="category" className="block text-sm mb-2">
                  카테고리 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="카테고리를 입력하세요"
                  required
                />
              </div>

              <div>
                <label htmlFor="quantity" className="block text-sm mb-2">
                  수량 <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="수량을 입력하세요"
                  min="1"
                  required
                />
              </div>

              <div>
                <label htmlFor="price" className="block text-sm mb-2">
                  가격 <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="가격을 입력하세요"
                  min="1"
                  required
                />
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Save className="w-5 h-5" />
                수정하기
              </button>
              <button
                type="button"
                onClick={() => navigate('/list')}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                취소
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
