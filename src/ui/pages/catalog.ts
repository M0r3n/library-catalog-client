import { books, genres } from '../../api/catalog';
import type { Collection, Book } from '../../types/models';
import { button, el, errorBox, input, label, link, pending } from '../components/dom';
export async function listPage(root:HTMLElement, kind:Collection, query:URLSearchParams) {
  const isBook=kind==='books', base='/'+kind;
  const page=Math.min(1000000,Math.max(1,Math.floor(Number(query.get('page')))||1));
  const q=query.get('q')??'', size=10;
  const data=await (isBook?books:genres).list(new URLSearchParams({q,page:String(page),size:String(size)}));
  const heading=el('div'); heading.className='heading';
  const create=link(isBook?'Добавить книгу':'Добавить жанр',base+'/create'); create.className='primary';
  heading.append(el('h1',isBook?'Книги':'Жанры'),create);
  const search=el('form'); search.className='search';
  const term=input('q',q,'search');term.required=false;term.maxLength=120;
  search.append(label('Поиск по названию',term),el('button','Найти'));
  function address(p:number, value=q){return base+'?'+new URLSearchParams({q:value,page:String(p)});}
  search.onsubmit=e=>{e.preventDefault();location.hash=address(1,term.value.trim());};
  root.replaceChildren(heading,search);
  if (!data.items.length) root.append(el('p','Нет данных.'));
  else {
    const list=el('ul');list.className='records';
    for (const item of data.items) {
      const row=el('li');row.append(link(item.name,base+'/'+item.id));
      if ('author' in item) {const book=item as Book;row.append(el('span',book.author+' · '+book.year));}
      list.append(row);
    }
    root.append(list);
  }
  const pager=el('footer');pager.append(el('span','Всего записей: '+data.total+' · Страница '+page));
  if(page>1)pager.append(link('Назад',address(page-1)));
  if(page*size<data.total)pager.append(link('Далее',address(page+1)));
  root.append(pager);
}
export async function detailPage(root:HTMLElement,kind:Collection,id:number) {
  const repo=kind==='books'?books:genres, base='/'+kind;
  const item=await repo.get(id);const card=el('article');card.className='panel';
  card.append(link('К списку',base),el('h1',item.name));
  const dl=el('dl');
  function field(key:string,value:string){dl.append(el('dt',key),el('dd',value));}
  field('Номер записи',String(item.id));
  if('genreId' in item){const book=item as Book;const genre=await genres.get(book.genreId);
    field('Автор',book.author);field('Год издания',String(book.year));field('Жанр',genre.name);}
  const actions=el('div');actions.className='actions';const notice=el('div');
  async function remove(){
    if(!confirm('Удалить «'+item.name+'»?'))return;
    del.disabled=true;notice.replaceChildren(pending('Удаление…'));
    try{await repo.remove(id);if(root.isConnected)location.hash=base;}
    catch(e){notice.replaceChildren(errorBox(e,remove));}
    finally{del.disabled=false;}
  }
  const del=button('Удалить',remove);del.className='danger';
  actions.append(link('Редактировать',base+'/'+id+'/edit'),del);
  card.append(dl,actions,notice);root.replaceChildren(card);
}
