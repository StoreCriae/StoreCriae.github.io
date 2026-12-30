const $ = s => document.querySelector(s)
const whatsapp='https://wa.me/'+loja.whatsapp.replace(/\D/g,'')
const paths = {
 moon:'M20.8 14A9.3 9.3 0 0 1 10 3.2 9.2 9.2 0 1 0 20.8 14Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M20 4l-1.5 1.5m-13 13L4 20',
 whatsapp:'M3 21l1.3-4.7A9.5 9.5 0 1 1 8 20z M8 7q-2 2 1.5 6t6.5 3l1-2-3-1.5-1.2 1Q10 12 9.8 10L11 9 9.5 6.7Z',
 heart:'M20.5 5.5a5.5 5.5 0 0 0-7.8 0L12 6.2l-.7-.7a5.5 5.5 0 0 0-7.8 7.8L12 21.5l8.5-8.2a5.5 5.5 0 0 0 0-7.8Z',
 instagram:'M8 3H16Q21 3 21 8V16Q21 21 16 21H8Q3 21 3 16V8Q3 3 8 3ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17.5 6.5v.4',
 menu:'M3 6h18M3 12h18M3 18h18',cube:'M12 2 22 7.5v10L12 23 2 17.5v-10ZM2 7.5 12 13l10-5.5M12 13v10M7 5l10 5.3',
 down:'M12 3v18m-7-7 7 7 7-7',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 layers:'m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
 spark:'M10 4Q10 12 2 13Q10 14 10 22Q11 14 18 13Q11 12 10 4ZM19 2v6m-3-3h6',close:'M5 5l14 14M19 5 5 19'
}
const icon = name => `<svg class="icon ico-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
function applyTheme(mode){
 const dark=mode==='dark'
 document.documentElement.dataset.theme=mode
 const toggle=$('#theme')
 toggle.innerHTML=icon(dark?'sun':'moon')
 toggle.title=dark?'Usar tema claro':'Usar tema escuro'
 toggle.setAttribute('aria-label',toggle.title)
 document.querySelectorAll('header img,footer img').forEach(img=>img.src=dark?'principal.png':'logo.png')
}
applyTheme(document.documentElement.dataset.theme)
$('#theme').onclick=()=>{
 const next=document.documentElement.dataset.theme==='dark'?'light':'dark'
 applyTheme(next)
 try{localStorage.setItem('criae-theme',next)}catch{}
}
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
document.querySelectorAll('[data-social]').forEach(el=>{el.href=el.dataset.social==='whatsapp'?whatsapp:loja[el.dataset.social];el.target='_blank';el.rel='noopener'})
$('#intro').textContent=loja.apresentacao
$('#shipping').textContent=loja.entregas
const nav=$('nav'), dialog=$('dialog'), products=loja.produtos
function updateNav(){
 nav.classList.remove('open')
 $('#menu').setAttribute('aria-expanded',false)
 nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash===(location.hash||'#inicio')))
}
updateNav()
window.onhashchange=updateNav
nav.onclick=()=>{updateNav();if(category===4)select(0)}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',nav.classList.toggle('open'))
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const escapeHTML=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const pictures=p=>(p.fotos||[p.foto]).filter(driveImages.valid)
function photo(p,index=0){
 const img=new Image()
 img.alt=p.nome
 const links=pictures(p)
 const placeholder=document.createElement('span')
 placeholder.className='noPhoto'
 placeholder.innerHTML=icon('cube')+'Foto em breve'
 if(!links.length)return placeholder
 driveImages.load(img,links[index],()=>img.replaceWith(placeholder))
 return img
}
const wholesale=p=>`Atacado: ${money(p.atacado)} cada • ${p.minimo}+ un.`
let favorites=new Set(),category=0,group=''
try{favorites=new Set(JSON.parse(localStorage.getItem('criae-favoritos')||'[]'))}catch{}
const tabs=document.querySelectorAll('.filters button')
function select(index){
 category=index
 group=''
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
 $('#saved').setAttribute('aria-pressed',index===4)
 $('.title h2').textContent=index===4?'Favoritos':'Catálogo'
 render()
}
tabs.forEach((b,i)=>b.onclick=()=>select(i))
$('#saved').onclick=()=>{$('#query').value='';select(category===4?0:4);$('#catalogo').scrollIntoView()}
$('#query').oninput=render
function render(){
 const groups=$('#groups'),grid=$('#grid')
 groups.replaceChildren()
 if(category===2){
  for(const name of new Set(['',...products.map(p=>p.colecao)])){
   const b=document.createElement('button')
   b.textContent=name||'Todas as coleções'
   b.setAttribute('aria-pressed',group===name)
   b.onclick=()=>{group=name;render()}
   groups.append(b)
  }
 }
 const term=normalize($('#query').value.trim())
 grid.replaceChildren()
 products.forEach(p=>{
  const liked=favorites.has(p.nome)
  if(![true,!p.colecao,p.colecao&&(!group||group===p.colecao),p.personalizar,liked][category])return
  if(!normalize([p.nome,p.colecao,p.descricao].join(' ')).includes(term))return
  const card=document.createElement('article')
  card.innerHTML=`<button class="product"><div class="photo"></div><h3>${escapeHTML(p.nome)}</h3><b class="price">${money(p.preco)}</b><small>${wholesale(p)}</small></button><button aria-label="Favoritar ${escapeHTML(p.nome)}" aria-pressed="${liked}" class="like">${icon('heart')}</button>`
  card.querySelector(".photo").append(photo(p))
  card.firstChild.onclick=()=>show(p)
  card.lastChild.onclick=()=>{
   if(liked)favorites.delete(p.nome);else favorites.add(p.nome)
   try{localStorage.setItem('criae-favoritos',JSON.stringify([...favorites]))}catch{}
   render()
  }
  grid.append(card)
 })
 if(!grid.children.length)grid.innerHTML='<p class="empty">'+(category===4&&!term?'Toque no coração de um produto para salvá-lo aqui.':'Nenhum produto encontrado.')+'</p>'
}
function show(p){
 $('#content').innerHTML=`<div class="detail"><div class="gallery"><div id="mainPhoto"></div><div id="photos"></div></div><div class="pad">
 <small>${escapeHTML(p.colecao||'Avulso')}${p.personalizar?' · Personalizável':''}</small>
 <h2>${escapeHTML(p.nome)}</h2><p>${escapeHTML(p.descricao)}</p>
 Varejo: <b>${money(p.preco)}</b> por unidade<small>${wholesale(p)}</small>
 <div class="line">Quantidade<div class="step"><button aria-label="Diminuir">−</button><input aria-label="Quantidade" type="number" min="1" max="99999" value="1"><button aria-label="Aumentar">+</button></div></div>
 <div class="line" aria-live="polite"><span id="tier"></span><b class="price" id="total"></b></div>
 <small>Envie a mensagem pelo WhatsApp para confirmar o valor${p.personalizar?', a personalização':''} e o frete.</small>
 <button class="pill outline" id="copy">Copiar pedido</button><a class="pill purple" id="contact" target="_blank" rel="noopener">${icon('whatsapp')} Pedir pelo WhatsApp</a>
 </div></div>`
 const images=pictures(p)
 if(images.length>1){
  const strip=$('#photos')
  function display(index){
   $('#mainPhoto').replaceChildren(photo(p,index))
   Array.from(strip.children).forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
  }
  images.forEach((name,i)=>{
   const button=document.createElement('button')
   button.setAttribute('aria-label',`Foto ${i+1} de ${images.length}`)
   button.append(photo(p,i))
   button.onclick=()=>display(i)
   strip.append(button)
  })
  display(0)
 }else $('#mainPhoto').append(photo(p))
 const input=$('.step input'),copy=$('#copy')
 let message
 function calc(){
  const qty=Math.min(99999,Math.max(1,Math.floor(Number(input.value)||1)))
  if(input.value!=='')input.value=qty
  const bulk=qty>=p.minimo,total=money(qty*(bulk?p.atacado:p.preco))
  $('#tier').textContent=bulk?'Subtotal no atacado':'Subtotal no varejo'
  $('#total').textContent=total
  message=`Olá, Criaê! Tenho interesse em ${qty} un. de ${p.nome} (${total}). ${p.personalizar?'Quero consultar a personalização. ':''}Podem confirmar o valor e a entrega?`
  $('#contact').href=whatsapp+'?text='+encodeURIComponent(message)
  copy.textContent='Copiar pedido'
  $('#manual')?.remove()
 }
 input.oninput=calc
 input.onblur=()=>{if(!input.value)input.value=1}
 $('.step button').onclick=()=>{input.value--;calc()}
 $('.step button:last-child').onclick=()=>{input.value++;calc()}
 calc()
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(message);copy.textContent='Pedido copiado!'}
  catch{const field=$('#manual')||document.createElement('textarea');field.id='manual';field.style.width='100%';field.value=message;copy.after(field);field.select();copy.textContent='Selecione e copie o texto abaixo'}
 }
 dialog.showModal()
}
select(0)

function setupBanner(){
 const art=$('.art')
 const slides=(loja.banners||[]).filter(driveImages.valid)
 if(!slides.length){art.hidden=true;return}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let current=0,paused=reduced.matches,timer
 const controls=document.createElement('div')
 controls.className='bannerControls'
 const counter=document.createElement('span')
 function button(label,path,handler){
  const el=document.createElement('button')
  el.setAttribute('aria-label',label)
  el.title=label
  el.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`
  el.onclick=handler
  controls.append(el)
  return el
 }
 button('Imagem anterior','M15 5l-7 7 7 7',()=>display(current-1))
 controls.append(counter)
 button('Próxima imagem','M9 5l7 7-7 7',()=>display(current+1))
 const toggle=button('Pausar carrossel','M8 5v14M16 5v14',()=>{
  paused=!paused
  schedule()
 })
 function schedule(){
  clearTimeout(timer)
  toggle.title=paused?'Reproduzir carrossel':'Pausar carrossel'
  toggle.setAttribute('aria-label',toggle.title)
  toggle.querySelector('path').setAttribute('d',paused?'M7 4l12 8-12 8Z':'M8 5v14M16 5v14')
  if(!paused&&slides.length>1&&!document.hidden)timer=setTimeout(()=>display(current+1),5000)
 }
 function display(index){
  current=(index+slides.length)%slides.length
  const name=slides[current]
  const image=new Image()
  image.id='banner'
  $('#banner').replaceWith(image)
  image.alt=loja.produtos.find(p=>pictures(p).includes(name))?.nome||`Destaque da loja ${current+1}`
  art.style.removeProperty('--cover')
  driveImages.load(image,name,()=>{
   if(!image.isConnected)return
   slides.splice(current,1)
   if(slides.length)display(current)
   else{clearTimeout(timer);art.hidden=true}
  },src=>{
   if(image.isConnected)art.style.setProperty('--cover',`url("${src}")`)
  })
  counter.textContent=`${current+1} / ${slides.length}`
  if(slides.length>1){if(!controls.isConnected)art.append(controls)}
  else controls.remove()
  schedule()
 }
 document.addEventListener('visibilitychange',schedule)
 display(0)
}
setupBanner()
