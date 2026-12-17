export interface Genre { id: number; name: string }
export interface Book extends Genre { author: string; year: number; genreId: number }
export interface Page<T> { total: number; items: T[] }
export type Collection = 'books' | 'genres';
export type GenreInput = Omit<Genre, 'id'>;
export type BookInput = Omit<Book, 'id'>;
