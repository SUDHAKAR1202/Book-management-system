import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api';


const fetchBooks = async ({ queryKey }) => {
  const [, params] = queryKey;
  const { page = 1, limit = 10, search = '', genre = '', status = '' } = params || {};

  const res = await api.get('/books');
  let books = res.data;

  if (search) {
    const lower = search.toLowerCase();
    books = books.filter(
      b =>
        b.title.toLowerCase().includes(lower) ||
        b.author.toLowerCase().includes(lower)
    );
  }

  if (genre) {
    books = books.filter(b => b.genre === genre);
  }
  if (status) {
    books = books.filter(b => b.status === status);
  }

  const total = books.length;
  const start = (page - 1) * limit;
  const paginated = books.slice(start, start + limit);

  return { data: paginated, total };
};



export function useBooks(params) {
  return useQuery({
    queryKey: ['books', params],
    queryFn: fetchBooks,
    placeholderData: (prev) => prev, 
  });
}


export function useAddBook() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (book) => api.post('/books', book),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['books'] });
    },
  });
}


export function useUpdateBook() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => api.put(`/books/${id}`, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['books'] });
    },
  });
}


export function useDeleteBook() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => api.delete(`/books/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['books'] });
    },
  });
}
