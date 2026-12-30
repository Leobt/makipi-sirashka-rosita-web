const $ = s => document.querySelector(s);
function whatsapp(link, message) {
  link.href = 'https://wa.me/593969680862?text=' + encodeURIComponent(message);
  link.target = '_blank';
  link.rel = 'noopener';
}
document.querySelectorAll('[data-wa]').forEach(a => whatsapp(a,'Hola, Makipi Sirashka Rosita. Me gustaría consultar sobre un pedido personalizado.'));
function toggle(open) {
  $('#links').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick = () => toggle(!$('#links').classList.contains('open'));
$('#links').onclick = () => toggle(false);
const slides = [['Bordado','Camisas bordadas'],['Aretes1','Aretes y wallkas'],['Artesana','Bordado a mano']];
let slide = 0;
document.querySelectorAll('.bar button').forEach((b,i)=>b.onclick=()=>{
  slide = (slide + (i ? 1 : 2)) % 3;
  const [file,title] = slides[slide];
  $('#hero').src='assets/img/'+file+'.jpg';
  $('#hero').alt=title;
  $('#hero').setAttribute('data-slide',slide);
  $('#caption').textContent='0'+(slide+1)+' / 03　 '+title;
});
const groups = [
  ['Bordados','Bordado',[2,0,3,4,1],'Camisa bordada'],
  ['Wallkas','Collar',[2,1,3,0,4],'Wallka · Collar artesanal'],
  ['Aretes','Aretes',[4,2,1,0,3],'Aretes artesanales'],
  ['Pulseras','Pulsera',[0,2,1,3],'Pulsera artesanal']
];
const products=[];
for(let n=0;n<5;n++){
  groups.forEach(([cat,file,order,title])=>{
    if(order[n]===undefined) return;
    products.push({cat,title,code:file[0]+'-0'+(n+1),src:'assets/img/'+file+(order[n]||'')+'.jpg',
      time:cat==='Bordados'?'4 semanas':'3 días'});
  });
}
let list=products, position=0;
const dialog=$('dialog');
function show(index){
  position=(index+list.length)%list.length;
  const p=list[position];
  $('#photo').src=p.src;
  $('#photo').alt=p.title+' '+p.code;
  $('#ref').textContent='Ref. '+p.code+' · '+(position+1)+' de '+list.length;
  $('#name').textContent=p.title;
  $('#time').textContent='Elaboración aproximada de '+p.time+' · Anticipo del 50 %';
  whatsapp($('#ask'),'Hola, me interesa el diseño '+p.code+' ('+p.title+'), foto '+p.src.split('/').pop()+'. ¿Qué precio tiene y qué colores puedo elegir?');
  if(!dialog.open) dialog.showModal();
}
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog) dialog.close()};
dialog.onkeydown=e=>{
  if(e.key==='ArrowLeft') show(position-1);
  if(e.key==='ArrowRight') show(position+1);
};
document.querySelectorAll('.viewer button').forEach((b,i)=>b.onclick=()=>show(position+(i?1:-1)));
function render(limit){
  $('#grid').replaceChildren();
  list.slice(0,limit).forEach((p,i)=>{
    const b=document.createElement('button');
    b.innerHTML='<img loading="lazy" alt="" src="'+p.src+'"><small>REF. '+p.code+'　↗</small>'+p.title;
    b.onclick=()=>show(i);
    $('#grid').append(b);
  });
  $('#more').hidden=list.length<=limit;
}
['Todos',...groups.map(g=>g[0])].forEach((cat,i)=>{
  const b=document.createElement('button');
  b.textContent=cat;
  b.onclick=()=>{
    document.querySelectorAll('#filters button').forEach(el=>el.setAttribute('aria-pressed',el===b));
    list=i?products.filter(p=>p.cat===cat):products;
    render(8);
  };
  $('#filters').append(b);
  if(!i) b.click();
});
$('#more').onclick=()=>render(list.length);
