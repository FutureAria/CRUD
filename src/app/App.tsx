import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ItemProvider } from '@/app/contexts/ItemContext';
import { MainPage } from '@/app/components/MainPage';
import { ListPage } from '@/app/components/ListPage';
import { CreatePage } from '@/app/components/CreatePage';
import { EditPage } from '@/app/components/EditPage';

export default function App() {
  return (
    <BrowserRouter>
      <ItemProvider>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/list" element={<ListPage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/edit/:id" element={<EditPage />} />
        </Routes>
      </ItemProvider>
    </BrowserRouter>
  );
}
