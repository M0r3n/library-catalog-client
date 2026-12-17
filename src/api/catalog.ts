import { request } from './client';
import type { Book, BookInput, Collection, Genre, GenreInput, Page } from '../types/models';
function repository<T, D>(name: Collection) {
  return {
    list: (query: URLSearchParams) => request<Page<T>>(name + '?' + query),
    get: (id: number) => request<T>(name + '/' + id),
    create: (input: D) => request<T>(name, { method: 'POST', body: JSON.stringify(input) }),
    update: (id: number, input: D) => request<void>(name + '/' + id, { method: 'PUT', body: JSON.stringify(input) }),
    remove: (id: number) => request<void>(name + '/' + id, { method: 'DELETE' })
  };
}
export const books = repository<Book, BookInput>('books');
export const genres = repository<Genre, GenreInput>('genres');
