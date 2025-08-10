import { useState } from 'react';
import type { ProductsType } from './products.type';

export function useProducts() {
  const [data, setData] = useState<ProductsType[]>([]);
  return { data, setData };
}