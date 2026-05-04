import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Item {
  id: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  createdAt: string;
}

interface ItemContextType {
  items: Item[];
  addItem: (item: Omit<Item, 'id' | 'createdAt'>) => void;
  updateItem: (id: string, item: Omit<Item, 'id' | 'createdAt'>) => void;
  deleteItem: (id: string) => void;
  getItemById: (id: string) => Item | undefined;
}

const ItemContext = createContext<ItemContextType | undefined>(undefined);

export const ItemProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Item[]>([
    {
      id: '1',
      name: '노트북',
      category: '전자제품',
      quantity: 5,
      price: 1500000,
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: '마우스',
      category: '전자제품',
      quantity: 20,
      price: 35000,
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      name: '의자',
      category: '가구',
      quantity: 10,
      price: 250000,
      createdAt: new Date().toISOString(),
    },
  ]);

  const addItem = (item: Omit<Item, 'id' | 'createdAt'>) => {
    const newItem: Item = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setItems([...items, newItem]);
  };

  const updateItem = (id: string, item: Omit<Item, 'id' | 'createdAt'>) => {
    setItems(items.map((i) => (i.id === id ? { ...i, ...item } : i)));
  };

  const deleteItem = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const getItemById = (id: string) => {
    return items.find((i) => i.id === id);
  };

  return (
    <ItemContext.Provider value={{ items, addItem, updateItem, deleteItem, getItemById }}>
      {children}
    </ItemContext.Provider>
  );
};

export const useItems = () => {
  const context = useContext(ItemContext);
  if (context === undefined) {
    throw new Error('useItems must be used within an ItemProvider');
  }
  return context;
};
