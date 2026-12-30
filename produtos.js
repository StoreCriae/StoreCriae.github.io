// Compartilhado pela vitrine e pelo painel. Preços calculados em centavos.
window.produtosUI = (() => {
 const normalizar = value => value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 const centavos = n => Math.round(n * 100)
 function oferta(p,agora=Date.now()){
  const d=p.desconto
  return d && d.preco>0 && d.preco<p.preco && (!d.ate || Date.parse(d.ate)>agora) ? d : null
 }
 function valor(p,quantidade=1){
  const promo=oferta(p)
  const varejo=centavos(promo?.preco ?? p.preco)
  const atacado=quantidade>=p.minimo && centavos(p.atacado)<=varejo
  const unidade=atacado?centavos(p.atacado):varejo
  return {unidade,total:unidade*quantidade,tipo:atacado?'Atacado':promo?'Promoção':'Varejo'}
 }
 function listar(items,query,ordem){
  const palavras=normalizar(query.trim()).split(/\s+/)
  const result=items.filter(p=>{
   const texto=normalizar([p.nome,p.colecao,p.descricao,...(p.tags||[])].join(' '))
   return palavras.every(palavra=>texto.includes(palavra))
  })
  if(ordem==='az'||ordem==='za')result.sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR',{sensitivity:'base',numeric:true})*(ordem==='az'?1:-1))
  if(ordem==='low'||ordem==='high')result.sort((a,b)=>(valor(a).unidade-valor(b).unidade)*(ordem==='low'?1:-1))
  return result
 }
 function observar(items,atualizar){
  let timer
  function agendar(){
   clearTimeout(timer)
   const agora=Date.now()
   const fim=Math.min(...items.map(p=>Date.parse(p.desconto?.ate)).filter(t=>t>agora))
   if(Number.isFinite(fim))timer=setTimeout(()=>{atualizar();agendar()},Math.min(2147483647,fim-agora+10))
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){atualizar();agendar()}})
  agendar()
  return agendar
 }
 // Catálogos antigos têm apenas o nome da coleção em cada produto.
 function completar(loja){
  loja.sobre ??= "Somos uma loja 100% online de produtos em impressão 3D. Criamos peças avulsas, coleções e presentes personalizados com seu nome ou sua marca."
  loja.duvidas ??= [
  {
    "pergunta": "Como fazer um pedido?",
    "resposta": "Abra o produto, escolha a quantidade e toque em “Pedir pelo WhatsApp” ou adicione as peças ao carrinho e envie o pedido completo. Envie a mensagem pronta para confirmar disponibilidade, entrega e pagamento."
  },
  {
    "pergunta": "Como funciona o atacado?",
    "resposta": "Cada produto tem uma quantidade mínima. Ao atingir essa quantidade do mesmo item, o preço de atacado vale para todas as unidades. Se houver promoção, aplicamos o menor preço disponível, sem acumular descontos."
  },
  {
    "pergunta": "Posso incluir um nome ou logo?",
    "resposta": "Escolha um item em Personalizáveis e informe o nome ou envie a arte pelo WhatsApp. Confirme o valor final antes de encomendar."
  }
]
  loja.colecoes ??= []
  const nomes=new Set(loja.colecoes.map(c=>c.nome))
  for(const p of loja.produtos){
   if(p.colecao&&!nomes.has(p.colecao)){
    loja.colecoes.push({nome:p.colecao,descricao:'',fotos:[]})
    nomes.add(p.colecao)
   }
  }
 }
 return {oferta,valor,listar,observar,completar}
})()
