import { login } from '../../api/auth';
import { el, errorBox, input, label, pending } from '../components/dom';
export function loginPage(root: HTMLElement, expired: boolean) {
  const form=el('form'); form.className='panel login'; const user=input('user','admin'), password=input('password','','password');
  user.autocomplete='username'; password.autocomplete='current-password';
  const send=el('button','Войти'), notice=el('div');
  form.append(el('h1','Вход в каталог'),label('Имя пользователя',user),label('Пароль',password),send,notice);
  if (expired) notice.append(el('p','Сессия завершена. Войдите снова.'));
  form.onsubmit=async ev=>{
    ev.preventDefault(); send.disabled=true; notice.replaceChildren(pending('Проверяем данные…'));
    try { await login(user.value,password.value); location.hash='/books'; }
    catch(e){notice.replaceChildren(errorBox(e,()=>form.requestSubmit()));}
    finally {send.disabled=false;}
  };
  root.replaceChildren(form);
}
