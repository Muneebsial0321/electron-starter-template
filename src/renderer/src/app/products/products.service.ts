import axios from 'axios';
import type { ProductsType } from './products.type';

const baseUrl = '/api/products';

export async function getProducts(): Promise<ProductsType[]> {
  try {
    const { data } = await axios.get(baseUrl);
    return data;
  } catch (error: any) {
    return error
  }
}