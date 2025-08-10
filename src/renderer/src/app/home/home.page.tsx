import { Button } from '@mui/material';
import { useHome } from './home.controller';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const { data } = useHome();

  return (
    <div>
      <h1>Home Page</h1>
      <Link to="/products"><Button>Button</Button></Link>
    </div>
  );
}