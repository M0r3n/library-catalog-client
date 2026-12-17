import { session } from '../api/session';
import { el, errorBox, link, pending } from '../ui/components/dom';
export type Render = (root: HTMLElement, path: string, query: URLSearchParams) => Promise<void>;
export function start(render: Render, navigation: () => void) {
  const app = document.querySelector<HTMLElement>('#app')!;
  async function route() {
    const url = new URL(location.hash.slice(1) || '/books', location.origin);
    if (!session.get() && url.pathname !== '/login') { location.hash='/login'; return; }
    navigation();
    const page=el('section'); app.replaceChildren(page); page.append(pending());
    try { await render(page,url.pathname,url.searchParams); }
    catch (e) { page.replaceChildren(errorBox(e,route),link('К каталогу','/books')); }
  }
  window.addEventListener('hashchange',route); void route();
}
