import { session } from './session';
export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message) }
}
export async function request<T>(path: string, init: RequestInit = {}, protectedRoute = true): Promise<T> {
  const headers = new Headers(init.headers);
  const token = session.get();
  if (protectedRoute && token) headers.set('Authorization', 'Bearer ' + token);
  if (init.body) headers.set('Content-Type', 'application/json');
  let response: Response;
  try { response = await fetch('/api/' + path, { ...init, headers }); }
  catch { throw new ApiError(0, 'Нет связи с сервером. Проверьте подключение и повторите запрос.'); }
  if (!response.ok) {
    if (response.status === 401 && protectedRoute && session.get() === token) {
      session.clear();
      location.hash = '/login?expired=1';
    }
    const messages: Record<number,string> = {
      400: 'Проверьте значения полей.', 401: protectedRoute ? 'Сессия завершена.' : 'Неверное имя или пароль.',
      404: 'Запись не найдена.', 409: 'Название жанра занято или нарушена связь книги с жанром.',
      429: 'Слишком много попыток. Попробуйте через минуту.'
    };
    throw new ApiError(response.status, messages[response.status] ?? 'Сервер недоступен. Код ' + response.status);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
