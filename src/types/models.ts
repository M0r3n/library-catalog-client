interface CatalogRecord { id: number; name: string }
export type Genre = CatalogRecord;
export interface Book extends CatalogRecord { author: string; year: number; genreId: number }
export interface Page<T> { total: number; items: T[] }
export type Collection = 'books' | 'genres';
export type GenreInput = Omit<Genre, 'id'>;
export type BookInput = Omit<Book, 'id'>;
