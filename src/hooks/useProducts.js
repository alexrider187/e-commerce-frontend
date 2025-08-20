import { useMemo, useState } from 'react';
import { fetchProducts } from '../services/productService';
import useAsync from './useAsync';

export default function useProducts({ search = '', sort = 'relevance', page = 1, pageSize = 12 }) {
  const { data, loading, error, retry } = useAsync(fetchProducts, []);
  const [internalPage, setInternalPage] = useState(page);

  const processed = useMemo(() => {
    const list = Array.isArray(data) ? data : [];

    // filter
    const filtered = search
      ? list.filter(p =>
          [p.name, p.description]
            .filter(Boolean)
            .join(' ')
            .toLowerCase()
            .includes(search.toLowerCase())
        )
      : list;

    // sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sort) {
        case 'price_asc':
          return (a.price ?? 0) - (b.price ?? 0);
        case 'price_desc':
          return (b.price ?? 0) - (a.price ?? 0);
        case 'name_asc':
          return (a.name || '').localeCompare(b.name || '');
        case 'name_desc':
          return (b.name || '').localeCompare(a.name || '');
        default:
          return 0; // relevance (no-op)
      }
    });

    const total = sorted.length;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const current = Math.min(Math.max(1, internalPage), pages);
    const start = (current - 1) * pageSize;
    const items = sorted.slice(start, start + pageSize);

    return { items, total, pages, current };
  }, [data, search, sort, pageSize, internalPage]);

  return {
    loading,
    error,
    retry,
    ...processed,
    setPage: setInternalPage,
  };
}
