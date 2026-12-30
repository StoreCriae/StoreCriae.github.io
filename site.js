const $ = s => document.querySelector(s)
const whatsapp='https://wa.me/'+loja.whatsapp.replace(/\D/g,'')
produtosUI.completar(loja)
const paths = {
 mix:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',
 cart:'M2 3h3l3 13h11l3-9H6M11 20a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 1 1 2.8 0M20 20a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 1 1 2.8 0',
 expand:'M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5',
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
$('#aboutText').textContent=loja.sobre
for(const faq of loja.duvidas){
 const details=document.createElement('details')
 const summary=document.createElement('summary')
 summary.textContent=faq.pergunta
 details.append(summary,faq.resposta)
 $('#duvidas').append(details)
}
if(!loja.duvidas.length){
 $('#duvidas').hidden=true
 $('nav a[href="#duvidas"]').hidden=true
 $('.columns').style.gridTemplateColumns='1fr'
}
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
const {listar,oferta,valor}=produtosUI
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
const brl=cents=>money(cents/100)
const saleEnd=p=>oferta(p)?.ate?'Até '+new Date(p.desconto.ate).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo',dateStyle:'short',timeStyle:'short'})+' (Brasília)':''
function prices(p){
 const deal=oferta(p)
 return (deal?'<del>'+money(p.preco)+'</del> ':'')+'<b class="price">'+money(deal?.preco??p.preco)+'</b>'
}
const wholesale=p=>oferta(p)?.preco<=p.atacado?'Promoção válida para qualquer quantidade': `Atacado: ${money(p.atacado)} cada • ${p.minimo}+ un.`
let favorites=new Set(),category=0,group=''
try{favorites=new Set(JSON.parse(localStorage.getItem('criae-favoritos')||'[]'))}catch{}
const tabs=document.querySelectorAll('.filters button')
function select(index,collectionName=''){
 category=index
 group=collectionName
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
 $('#saved').setAttribute('aria-pressed',index===4)
 $('.title h2').textContent=index===4?'Favoritos':'Catálogo'
 render()
}
tabs.forEach((b,i)=>b.onclick=()=>select(i))
$('#saved').onclick=()=>{$('#query').value='';select(category===4?0:4);$('#catalogo').scrollIntoView()}
$('#query').oninput=render
$('#sort').onchange=render
function render(){
 const groups=$('#groups'),grid=$('#grid')
 groups.replaceChildren()
 if(category===1){
  for(const name of new Set(['',...products.map(p=>p.colecao)])){
   const b=document.createElement('button')
   b.textContent=name||'Todas as coleções'
   b.setAttribute('aria-pressed',group===name)
   b.onclick=()=>{group=name;render()}
   groups.append(b)
  }
 }
 const term=$('#query').value.trim()
 grid.replaceChildren()
 listar(products,term,$('#sort').value).forEach(p=>{
  const liked=favorites.has(p.nome)
  if(![true,p.colecao&&(!group||group===p.colecao),p.personalizar,p.sortido,liked,!p.colecao][category])return
  const card=document.createElement('article')
  card.innerHTML=`<button class="product"><div class="photo">${oferta(p)?'<span class="sale">Oferta</span>':''}</div><h3>${escapeHTML(p.nome)}</h3>${prices(p)}<small>${wholesale(p)}</small></button><button aria-label="Favoritar ${escapeHTML(p.nome)}" aria-pressed="${liked}" class="like">${icon('heart')}</button>`
  card.querySelector(".photo").append(photo(p))
  card.firstChild.onclick=()=>show(p)
  card.lastChild.onclick=()=>{
   if(liked)favorites.delete(p.nome);else favorites.add(p.nome)
   try{localStorage.setItem('criae-favoritos',JSON.stringify([...favorites]))}catch{}
   render()
  }
  const add=document.createElement('button')
  add.className='quickAdd'
  add.innerHTML=icon('cart')
  add.title='Adicionar ao carrinho'
  add.setAttribute('aria-label','Adicionar '+p.nome+' ao carrinho')
  add.onclick=()=>{
   addItem(p,1)
   const notice=$('#cartNotice')
   notice.textContent=p.nome+' · '+cart.get(p)+' no carrinho'
   notice.hidden=false
   clearTimeout(noticeTimer)
   noticeTimer=setTimeout(()=>notice.hidden=true,2300)
  }
  card.append(add)
  grid.append(card)
 })
 if(!grid.children.length)grid.innerHTML='<p class="empty">'+(category===4&&!term?'Toque no coração de um produto para salvá-lo aqui.':'Nenhum produto encontrado.')+'</p>'
}
const viewer=$('#viewer')
let refreshDetails=()=>{}
function gallery(p){
 const links=pictures(p)
 const main=$('#mainPhoto'),strip=$('#photos')
 let index=0
 function display(i){
  index=links.length?(i+links.length)%links.length:0
  main.replaceChildren(photo(p,index))
  if(links.length){
   const zoom=document.createElement('button')
   zoom.className='zoom'
   zoom.setAttribute('aria-label','Ampliar foto em tela cheia')
   zoom.innerHTML=icon('expand')
   zoom.onclick=()=>{
    full(index)
    viewer.showModal()
   }
   main.append(zoom)
  }
  Array.from(strip.children).forEach((button,j)=>button.setAttribute('aria-pressed',j===index))
 }
 function full(i){
  index=links.length?(i+links.length)%links.length:0
  $('#fullPhoto').replaceChildren(photo(p,index))
  $('#counter').textContent=(index+1)+' / '+links.length
 }
 if(links.length>1)links.forEach((_,i)=>{
  const button=document.createElement('button')
  button.setAttribute('aria-label',`Foto ${i+1} de ${links.length}`)
  button.append(photo(p,i))
  button.onclick=()=>display(i)
  strip.append(button)
 })
 $('#prev').hidden=$('#next').hidden=links.length<2
 $('#prev').onclick=()=>full(index-1)
 $('#next').onclick=()=>full(index+1)
 viewer.onkeydown=e=>{
  if(e.key==='ArrowLeft')full(index-1)
  if(e.key==='ArrowRight')full(index+1)
 }
 viewer.querySelector('.close').onclick=()=>viewer.close()
 viewer.onclose=()=>display(index)
 display(0)
}
const cart=new Map()
let noticeTimer
function addItem(p,quantity){
 cart.set(p,limit((cart.get(p)||0)+quantity))
 saveCart()
}
let headerVisible=true
function positionCart(){
 $('#cart').classList.toggle('float',!headerVisible&&cart.size>0)
}
new IntersectionObserver(([entry])=>{
 headerVisible=entry.isIntersecting
 positionCart()
}).observe($('header'))
const limit=n=>Math.min(99999,Math.max(1,Math.floor(Number(n)||1)))
try{
 const saved=new Map(JSON.parse(localStorage.getItem('criae-cart')||'[]'))
 for(const p of products)if(saved.has(p.nome))cart.set(p,limit(saved.get(p.nome)))
}catch{}
function saveCart(){
 positionCart()
 const count=[...cart.values()].reduce((sum,n)=>sum+n,0)
 $('#cart span').hidden=!count
 $('#cart span').textContent=count>99?'99+':count
 $('#cart').setAttribute('aria-label',`Carrinho, ${count} itens`)
 try{localStorage.setItem('criae-cart',JSON.stringify([...cart].map(([p,n])=>[p.nome,n])))}catch{}
}
function step(container,qty,update){
 container.innerHTML='<button aria-label="Diminuir">−</button><input aria-label="Quantidade" type="number" min="1" max="99999"><button aria-label="Aumentar">+</button>'
 const input=container.querySelector('input')
 input.value=qty
 input.oninput=()=>{
  if(input.value!=='')input.value=limit(input.value)
  update(limit(input.value))
 }
 input.onblur=()=>{if(!input.value)input.value=1}
 container.firstChild.onclick=()=>{input.value--;input.oninput()}
 container.lastChild.onclick=()=>{input.value++;input.oninput()}
}
const actions=`<a class="pill purple" id="contact" target="_blank" rel="noopener">${icon('whatsapp')} Pedir pelo WhatsApp</a><button id="copy">Copiar pedido</button>`
function order(entries){
 let total=0
 const lines=entries.map(([p,n])=>{
  const cost=valor(p,n)
  total+=cost.total
  return `• ${n} × ${p.nome} — ${brl(cost.unidade)} cada (${cost.tipo}) = ${brl(cost.total)}`
 })
 const message=['Olá, Criaê! Gostaria de pedir:',...lines,'','Subtotal: '+brl(total),
  entries.some(([p])=>p.personalizar)?'Podem confirmar personalização, disponibilidade e frete?':'Podem confirmar disponibilidade e frete?'].join('\n')
 $('#total').textContent=brl(total)
 $('#contact').href=whatsapp+'?text='+encodeURIComponent(message)
 const copy=$('#copy')
 copy.textContent='Copiar pedido'
 $('#manual')?.remove()
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(message);copy.textContent='Pedido copiado!'}
  catch{
   const field=$('#manual')||document.createElement('textarea')
   field.id='manual';field.value=message;field.readOnly=true;copy.after(field);field.select()
   copy.textContent='Selecione e copie o pedido'
  }
 }
}
function openDialog(label){
 dialog.setAttribute('aria-label',label)
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 dialog.querySelector('.close').focus({preventScroll:true})
}
function show(p){
 $('#content').innerHTML=`<div class="detail"><div class="gallery"><div id="mainPhoto"></div><div id="photos"></div></div><div class="pad">
 <small>${p.colecao?'Colecionável':'Avulso'}${p.sortido?' · Sortido':''}${p.personalizar?' · Personalizável':''}</small>
 <h2>${escapeHTML(p.nome)}</h2><p>${escapeHTML(p.descricao)}</p>
 <div id="unitPrice"></div>
 <div class="line">Quantidade<div class="step"></div></div>
 <div class="line" aria-live="polite"><span id="tier"></span><b class="price" id="total"></b></div>
 <button class="pill lime" id="add">${icon('cart')} Adicionar ao carrinho</button>
 ${actions}</div></div>`
 if(p.colecao){
  const jump=document.createElement('button')
  jump.className='collectionLink'
  jump.textContent='Ver coleção '+p.colecao+' →'
  jump.onclick=()=>{
   dialog.close()
   const target=collectionCards.get(p.colecao)
   target.scrollIntoView({block:'center'})
   target.querySelector('.browse').focus({preventScroll:true})
  }
  $('#unitPrice').before(jump)
 }
 gallery(p)
 let quantity=1
 refreshDetails=()=>{
  $('#unitPrice').innerHTML=prices(p)+'<small>'+wholesale(p)+'</small><small>'+saleEnd(p)+'</small>'
  $('#tier').textContent='Subtotal · '+valor(p,quantity).tipo
  order([[p,quantity]])
 }
 step($('.step'),quantity,n=>{quantity=n;refreshDetails()})
 $('#add').onclick=()=>{
  addItem(p,quantity)
  showCart()
 }
 refreshDetails()
 openDialog(p.nome)
}
function showCart(){
 const content=$('#content')
 content.innerHTML=`<section class="pad basket"><h2>Meu carrinho</h2><div id="items"></div>
 ${cart.size?`<div class="line"><strong>Subtotal</strong><b class="price" id="total" aria-live="polite"></b></div>
 <small>Frete e personalizações serão confirmados no WhatsApp.</small>${actions}`:'<p>Seu carrinho está vazio.</p>'}
 <button class="pill outline" id="continue">Continuar comprando</button></section>`
 $('#continue').onclick=()=>{dialog.close();$('#catalogo').scrollIntoView()}
 const rows=[]
 for(const [p,qty] of cart){
  const row=document.createElement('div')
  row.className='item'
  row.innerHTML=`<div class="itemPhoto"></div><div><strong>${escapeHTML(p.nome)}</strong><small></small>
  <button class="remove">Remover</button></div><div class="step"></div><b></b>`
  row.querySelector('.itemPhoto').append(photo(p))
  row.querySelector('.remove').onclick=()=>{cart.delete(p);saveCart();showCart()}
  step(row.querySelector('.step'),qty,n=>{cart.set(p,n);saveCart();refreshDetails()})
  $('#items').append(row)
  rows.push(()=>{
   const cost=valor(p,cart.get(p))
   row.querySelector('small').textContent=brl(cost.unidade)+' cada · '+cost.tipo
   row.querySelector('b').textContent=brl(cost.total)
  })
 }
 refreshDetails=()=>{rows.forEach(update=>update());if(cart.size)order([...cart])}
 refreshDetails()
 openDialog('Meu carrinho')
}
$('#cart').onclick=showCart
saveCart()
select(0)
produtosUI.observar(products,()=>{
 render()
 if(dialog.open)refreshDetails()
})
const collectionCards=new Map()
function renderCollections(){
 const section=$('#colecoes')
 for(const collection of loja.colecoes){
  const children=products.filter(p=>p.colecao===collection.nome)
  const card=document.createElement('article')
  card.className='setCard'
  card.innerHTML='<div class="setCover"><div class="setImage"></div></div><div class="setBody"><small></small><h3></h3><p></p><button class="pill purple browse">Ver produtos →</button></div>'
  const slides=pictures(collection).length?collection:{nome:collection.nome,fotos:children.flatMap(pictures).slice(0,1)}
  const count=pictures(slides).length
  const image=card.querySelector('.setImage')
  image.append(photo(slides))
  if(count>1){
   const controls=document.createElement('div')
   controls.className='bannerControls'
   controls.innerHTML='<button aria-label="Capa anterior">‹</button><span></span><button aria-label="Próxima capa">›</button>'
   let i=0
   function change(delta){
    i=(i+delta+count)%count
    image.replaceChildren(photo(slides,i))
    controls.querySelector('span').textContent=(i+1)+' / '+count
   }
   controls.firstChild.onclick=()=>change(-1)
   controls.lastChild.onclick=()=>change(1)
   controls.querySelector('span').textContent='1 / '+count
   card.querySelector('.setCover').append(controls)
  }
  card.querySelector('small').textContent=children.length===1?'1 produto':children.length+' produtos'
  card.querySelector('h3').textContent=collection.nome
  card.querySelector('p').textContent=collection.descricao
  const browse=card.querySelector('.browse')
  if(!children.length){browse.disabled=true;browse.textContent='Em breve'}
  browse.onclick=()=>{
   $('#query').value=''
   select(1,collection.nome)
   $('#catalogo').scrollIntoView()
   tabs[1].focus({preventScroll:true})
  }
  collectionCards.set(collection.nome,card)
  $('#sets').append(card)
 }
 if(!collectionCards.size){
  section.hidden=true
  $('nav a[href="#colecoes"]').hidden=true
 }
}
renderCollections()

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
