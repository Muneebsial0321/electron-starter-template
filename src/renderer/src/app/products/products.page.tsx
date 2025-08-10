import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useProducts } from './products.controller';

export default function ProductsPage() {
  const { data } = useProducts();

  return (
    <div>
      <h1>Products Page</h1>
      <Link to="/"><Button variant='contained'>Button</Button></Link>
    </div>
  );
}