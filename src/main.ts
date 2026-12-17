import './style.css';
import { session } from './api/session';
import { logout } from './api/auth';
import { start } from './router/router';
import { listPage,detailPage } from './ui/pages/catalog';
import { formPage } from './ui/pages/form';
import { loginPage } from './ui/pages/login';
import { button,el,link } from './ui/components/dom';
start(async(root,path,query)=>{
  if(path==='/login'){loginPage(root,query.has('expired'));return;}
  if(path==='/'){location.hash='/books';return;}
  const [,kind,id,action,...extra]=path.split('/');
  if ((kind==='books'||kind==='genres')&&!extra.length){
    if(!id&&!action){await listPage(root,kind,query);return;}
    if(id==='create'&&!action){await formPage(root,kind);return;}
    if(id && /^[1-9]\d*$/.test(id)){
      if(!action){await detailPage(root,kind,Number(id));return;}
      if(action==='edit'){await formPage(root,kind,Number(id));return;}
    }
  }
  root.replaceChildren(el('h1','Страница не найдена'),link('К книгам','/books'));
},()=>{
  const nav=document.querySelector('nav')!;nav.replaceChildren();
  if(session.get())nav.append(link('Книги','/books'),link('Жанры','/genres'),button('Выйти',logout));
});
