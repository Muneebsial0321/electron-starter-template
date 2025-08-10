import type { RouteObject } from 'react-router-dom';
import { default as ProductsPage } from './products.page';

export const ProductsRoute: RouteObject = {
  path: 'products',
  children: [
    {
      index: true,
      element: <ProductsPage />
    }
  ]
};