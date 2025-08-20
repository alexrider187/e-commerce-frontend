import { useParams } from 'react-router-dom';
import { fetchProductById } from '../services/productService';
import useAsync from './useAsync';

export default function useProduct() {
  const { id } = useParams();
  const { data, loading, error, retry } = useAsync(() => fetchProductById(id), [id]);
  return { product: data, loading, error, retry };
}
