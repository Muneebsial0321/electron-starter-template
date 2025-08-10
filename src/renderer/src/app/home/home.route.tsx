import type { RouteObject } from 'react-router-dom';
import { default as HomePage } from './home.page';

export const HomeRoute: RouteObject = {
  path: '/',
  children: [
    {
      index: true,
      element: <HomePage />
    }
  ]
};