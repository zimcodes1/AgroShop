import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Stall, StallProduct } from '../types/index';
import { STALLS as MOCK_STALLS, STALL_PRODUCTS as MOCK_STALL_PRODUCTS } from '../data/mock';

interface StallsContextType {
  stalls: Stall[];
  stallProducts: StallProduct[];
  addStall: (newStall: Stall) => Promise<void>;
  addStallProduct: (newProduct: StallProduct) => Promise<void>;
  updateStallProduct: (updatedProduct: StallProduct) => Promise<void>;
  batchUpdateStallProducts: (products: StallProduct[]) => Promise<void>;
  setStallProductsForStall: (stallId: string, products: StallProduct[]) => void;
}

const StallsContext = createContext<StallsContextType | undefined>(undefined);

export function StallsProvider({ children }: { children: ReactNode }) {
  const [stalls, setStalls] = useState<Stall[]>(MOCK_STALLS);
  const [stallProducts, setStallProducts] = useState<StallProduct[]>(MOCK_STALL_PRODUCTS);

  const addStall = async (newStall: Stall) => {
    setStalls(prev => [...prev, newStall]);
  };

  const addStallProduct = async (newProduct: StallProduct) => {
    setStallProducts(prev => {
      const exists = prev.find(p => p.id === newProduct.id);
      if (exists) return prev.map(p => p.id === newProduct.id ? newProduct : p);
      return [...prev, newProduct];
    });
  };

  const updateStallProduct = async (updatedProduct: StallProduct) => {
    setStallProducts(prev =>
      prev.map(p => p.id === updatedProduct.id ? updatedProduct : p)
    );
  };

  const batchUpdateStallProducts = async (products: StallProduct[]) => {
    setStallProducts(prev => {
      const ids = new Set(products.map(p => p.id));
      return [...prev.filter(p => !ids.has(p.id)), ...products];
    });
  };

  const setStallProductsForStall = (stallId: string, products: StallProduct[]) => {
    setStallProducts(prev => [
      ...prev.filter(p => p.stallId !== stallId),
      ...products,
    ]);
  };

  return (
    <StallsContext.Provider value={{
      stalls,
      stallProducts,
      addStall,
      addStallProduct,
      updateStallProduct,
      batchUpdateStallProducts,
      setStallProductsForStall,
    }}>
      {children}
    </StallsContext.Provider>
  );
}

export function useStalls() {
  const context = useContext(StallsContext);
  if (context === undefined) {
    throw new Error('useStalls must be used within a StallsProvider');
  }
  return context;
}
