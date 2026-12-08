const phone=matchMedia('(max-width:800px)');
if(phone.matches){
const advanced=document.createElement('details');
advanced.innerHTML='<summary>高低速細項（選填）</summary>';
$('rl').parentElement.before(advanced);
for(const key of ['rl','rh','cl','ch'])advanced.append($(key).parentElement);
for(const key of ['rebound','compression']){
const field=$(key),label=field.parentElement,wrap=document.createElement('div'),title=label.textContent;
label.className='stepField';field.inputMode='numeric';field.setAttribute('aria-label',title);
wrap.className='stepper';label.replaceWith(wrap);wrap.append(field);
const box=document.createElement('div');box.className='stepField';wrap.before(box);box.append(title,wrap);
for(const n of [-1,1]){const b=document.createElement('button');b.type='button';b.textContent=n<0?'−':'＋';b.setAttribute('aria-label',title+(n<0?'減一段':'加一段'));b.onclick=()=>{if(!field.value&&n<0)return;n<0?field.stepDown():field.stepUp();field.dispatchEvent(new Event('input',{bubbles:true}))};wrap.append(b)}
}
for(const b of document.querySelectorAll('[data-page]'))b.addEventListener('click',()=>$(b.dataset.page).scrollIntoView({block:'start'}));
$('form').addEventListener('submit',()=>{if(!$('history').classList.contains('hidden'))$('history').scrollIntoView()});
$('addbike').addEventListener('toggle',()=>{if($('addbike').open)$('addbike').scrollIntoView()});
}
