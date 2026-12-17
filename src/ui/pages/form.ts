import { books, genres } from '../../api/catalog';
import type { Collection } from '../../types/models';
import { el, errorBox, input, label, link, pending } from '../components/dom';
export async function formPage(root:HTMLElement,kind:Collection,id?:number){
  const base='/'+kind, form=el('form');form.className='panel';
  const book=kind==='books' && id ? await books.get(id):undefined;
  const genre=kind==='genres' && id ? await genres.get(id):undefined;
  const title=input('name',book?.name??genre?.name??''); title.minLength=2;title.maxLength=120;
  const author=input('author',book?.author), year=input('year',book?String(book.year):'','number'), choice=el('select');
  form.append(link('К списку',base),el('h1',id?'Редактирование':kind==='books'?'Новая книга':'Новый жанр'),label('Название',title));
  if(kind==='books'){
    author.maxLength=100;year.min='1';year.max='2100';choice.required=true;choice.name='genreId';
    choice.append(new Option('Выберите жанр',''));
    for(let page=1;;page++){
      const data=await genres.list(new URLSearchParams({page:String(page),size:'100'}));
      for(const row of data.items) choice.append(new Option(row.name,String(row.id)));
      if(!data.items.length || page*100>=data.total)break;
    }
    if(choice.options.length===1){root.replaceChildren(el('h1','Новая книга'),el('p','Справочник жанров пуст. Для книги нужен жанр.'),link('Добавить жанр','/genres/create'));return;}
    if(book)choice.value=String(book.genreId);
    form.append(label('Автор',author),label('Год издания',year),label('Жанр',choice));
  }
  const save=el('button','Сохранить'),notice=el('div');form.append(save,notice);
  form.onsubmit=async e=>{
    e.preventDefault();title.value=title.value.trim();if(!form.reportValidity())return;
    save.disabled=true;notice.replaceChildren(pending('Сохранение…'));
    try{
      let key=id;const name=title.value;
      if(kind==='books'){
        const payload={name,author:author.value.trim(),year:year.valueAsNumber,genreId:Number(choice.value)};
        if(id)await books.update(id,payload);else key=(await books.create(payload)).id;
      }else if(id)await genres.update(id,{name});else key=(await genres.create({name})).id;
      if(root.isConnected)location.hash=base+'/'+key;
    }catch(error){notice.replaceChildren(errorBox(error,()=>form.requestSubmit()));}
    finally{save.disabled=false;}
  };
  root.replaceChildren(form);
}
