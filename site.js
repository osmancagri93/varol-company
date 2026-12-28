const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const toggle=$('.toggle')
function closeSubs(except){
  for(const btn of all('.sub button'))if(btn!==except)btn.setAttribute('aria-expanded','false')
}
function menu(open=false){
  toggle.setAttribute('aria-expanded',open)
  $('nav').classList.toggle('open',open)
  closeSubs()
}
toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')!=='true')
for(const btn of all('.sub button')){
  btn.onclick=()=>{
    closeSubs(btn)
    btn.setAttribute('aria-expanded',btn.getAttribute('aria-expanded')!=='true')
  }
}
document.addEventListener('click',e=>{if(!e.target.closest('header'))menu()})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))menu()})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
   const open=$('.sub button[aria-expanded=true]')
   if(open){open.focus();closeSubs()}else if($('nav.open')){menu();toggle.focus()}
 }
})
const slides=all('.slide')
if(slides.length){
 let current=0,start
 function move(n){
   slides[current].hidden=true
   current=(current+n+slides.length)%slides.length
   slides[current].hidden=false
   $('#num').textContent=String(current+1).padStart(2,'0')
   $('.track i').style.transform='translateX('+current*100+'%)'
 }
 for(const b of all('[data-move]'))b.onclick=()=>move(Number(b.dataset.move))
 $('.hero').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowLeft'?-1:1)}
 $('.stage').ontouchstart=e=>{start=e.touches[0]}
 $('.stage').ontouchend=e=>{
   if(!start)return
   let dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
   if(Math.abs(dx)>Math.max(Math.abs(dy),50))move(dx<0?1:-1)
 }
}
if($('.filters')){
 const input=$('.filters input')
 const normalize=s=>s.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/\p{M}/gu,'')
 function filter(){
   let category=$('.filters [aria-pressed=true]').dataset.filter,count=0
   for(let card of all('.card')){
     card.hidden=!!((category&&category!==card.dataset.category)||!normalize(card.textContent).includes(normalize(input.value.trim())))
     if(!card.hidden)count++
   }
   $('#noresults').hidden=count>0
 }
 input.oninput=filter
 for(let b of all('[data-filter]'))b.onclick=()=>{
   for(let option of all('[data-filter]'))option.setAttribute('aria-pressed',option===b)
   filter()
 }
}
if($('#share'))$('#share').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);$('#share').textContent='Bağlantı kopyalandı'}
 catch{prompt('Bağlantıyı kopyalayın',location.href)}
}
for(const frame of all('.charts iframe')){
 function size(){
   const body=frame.contentDocument.body
   if(!body||!body.children.length)return
   new ResizeObserver(()=>{frame.style.height=body.scrollHeight+4+'px'}).observe(body)
 }
 frame.onload=size
 if(frame.contentDocument.readyState==='complete')size()
}