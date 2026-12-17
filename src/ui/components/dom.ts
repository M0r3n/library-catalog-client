export function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = '') {
  const node = document.createElement(tag); node.textContent = text; return node;
}
export function link(text: string, route: string) {
  const a = el('a', text); a.href = '#' + route; return a;
}
export function button(text: string, action: () => void) {
  const b = el('button', text); b.type='button'; b.onclick=action; return b;
}
export function label(text: string, control: HTMLElement) {
  const l = el('label', text); l.append(control); return l;
}
export function input(name: string, value='', type='text') {
  const i=el('input'); i.name=name; i.value=value; i.type=type; i.required=true; return i;
}
export function errorBox(error: unknown, retry: () => void) {
  const box=el('aside'); box.setAttribute('role','alert');
  box.append(el('p', error instanceof Error ? error.message : 'Не удалось выполнить запрос.'), button('Повторить', retry));
  return box;
}
export function pending(text='Загрузка…') {
  const p=el('p',text); p.setAttribute('role','status'); return p;
}
