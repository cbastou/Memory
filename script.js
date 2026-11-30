const IMAGES = ["images/image-1.png", "images/image-2.jpg", "images/image-3.jpg", "images/image-4.jpg", "images/image-5.jpg", "images/image-6.jpg", "images/image-7.jpg", "images/image-8.jpg", "images/image-9.jpg"];
const DOS = "images/dos.png";
const $ = s => document.querySelector(s);
const home=$('#home'), game=$('#game'), grille=$('#grille'), bravo=$('#bravo'), live=$('#live');

// Texte circulaire « TAP TO PLAY . »
(function(){
  const t=$('#tap'); const txt="TAP TO PLAY .";
  const anneau=document.createElement('div'); anneau.className='anneau'; t.appendChild(anneau);
  [...txt].forEach((c,i)=>{
    if(c===' ') return;
    const s=document.createElement('span');
    s.textContent=c; s.style.setProperty('--a',(-113.55+25.71*i)+'deg');
    anneau.appendChild(s);
  });
})();

let premiere=null, verrou=false, trouvees=0;

function melanger(a){
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}

function nouvellePartie(){
  premiere=null; verrou=false; trouvees=0;
  bravo.hidden=true; grille.innerHTML='';
  const paquet=melanger(IMAGES.flatMap((_,i)=>[i,i]));
  paquet.forEach((id,n)=>{
    const b=document.createElement('button');
    b.type='button'; b.className='carte'; b.dataset.id=id;
    b.setAttribute('aria-label','Carte '+(n+1)+', face cachée');
    b.innerHTML='<div class="inner"><div class="dos" style="background-image:url('+DOS+')"></div><div class="face"><img alt="" src="'+IMAGES[id]+'"></div></div>';
    b.addEventListener('click',()=>cliquer(b));
    grille.appendChild(b);
  });
}

function cliquer(c){
  if(verrou || c===premiere || c.classList.contains('retournee')) return;
  c.classList.add('retournee');
  if(!premiere){ premiere=c; return; }
  const a=premiere, b=c; premiere=null; verrou=true;
  if(a.dataset.id===b.dataset.id){
    // Paire identique : reste retournée, cadre jaune
    a.classList.add('juste'); b.classList.add('juste');
    [a,b].forEach(x=>x.setAttribute('aria-label','Carte validée'));
    trouvees++; verrou=false;
    live.textContent='Paire trouvée ('+trouvees+' sur '+IMAGES.length+')';
    if(trouvees===IMAGES.length) setTimeout(()=>{bravo.hidden=false;$('#rejouer').focus();},900);
  }else{
    // Paires différentes : cadre rouge puis retournement
    a.classList.add('faux'); b.classList.add('faux');
    live.textContent='Ce ne sont pas les mêmes cartes';
    setTimeout(()=>{
      [a,b].forEach(x=>x.classList.remove('retournee'));
      setTimeout(()=>{[a,b].forEach(x=>x.classList.remove('faux'));verrou=false;},300);
    },1000);
  }
}

function jouer(){ home.hidden=true; game.hidden=false; nouvellePartie(); window.scrollTo(0,0); }
home.addEventListener('click',jouer);
$('#menu').addEventListener('click',()=>{game.hidden=true;home.hidden=false;bravo.hidden=true;});
$('#rejouer').addEventListener('click',nouvellePartie);
