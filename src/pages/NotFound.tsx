import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';
import { Container } from '../components/ui';

export default function NotFound() {
  useSeo('Page not found', 'The page you are looking for does not exist.');
  return (
    <Container className="py-24 text-center">
      <h1 className="text-4xl font-extrabold text-navy">Page not found</h1>
      <p className="mt-3 text-ink/80">The page you requested does not exist or has moved.</p>
      <Link to="/" className="mt-6 inline-block rounded-md bg-brand px-5 py-3 text-sm font-bold text-white">Back to home</Link>
    </Container>
  );
}
