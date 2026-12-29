const $=s=>document.querySelector(s), S=SITIO;
const redes=()=>['instagram:ig','linkedin:li','behance:be'].map(r=>{const[n,i]=r.split(':');return `<a href="${S[n]}" aria-label="${n}"><img src="img/${i}.png" alt=""></a>`}).join('');
$('nav').innerHTML=`<a href="index.html"><img src="${S.logo}" alt="Inicio" width="100"></a><a href="index.html#portfolio">Portfolio</a><a href="index.html#sobre">Sobre mí</a><a href="index.html#contacto">Contacto</a><div class="redes">${redes()}</div>`;
$('footer').innerHTML=`<div class="redes">${redes()}</div><p>${S.footer}</p><img src="${S.marca}" alt="Ilustrali" width="220">`;
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=S[e.dataset.t]);
document.querySelectorAll('[data-i]').forEach(e=>e.src=S[e.dataset.i]);
if($('.grid')){
 $('.grid').innerHTML=PROYECTOS.map((p,i)=>`<a href="proyecto.html?p=${i}"><img src="${p.portada}" alt="${p.titulo}"></a>`).join('');
 $('#exp').innerHTML=S.experiencia.map(([t,d])=>`<h3>${t}</h3><p class="pre">${d}</p>`).join('');
 $('.tools').innerHTML=S.herramientas.map(([i,n])=>`<span><img src="img/${i}.png" alt="${i}">${n}</span>`).join('');
}else{
 const p=PROYECTOS[new URLSearchParams(location.search).get('p')]||PROYECTOS[0];
 const fotos=a=>a.length?`<div class="par rev">${a.map(f=>`<img src="${f}" alt="${p.titulo}">`).join('')}</div>`:'';
 $('main').innerHTML=`<img class="ancho" src="${p.banner}" alt="${p.titulo}"><div class="intro rev"><h1>${p.titulo}</h1><p class="pre">${p.intro}</p></div>${fotos(p.galeria)}<section class="proceso"><div class="rev"><h2>${p.procesoTitulo}</h2><p class="pre">${p.proceso}</p></div>${fotos(p.detalle)}</section><div class="intro pre rev">${p.cierre}</div>`;
}
const o=new IntersectionObserver(l=>l.forEach(x=>x.isIntersecting&&x.target.classList.add('ver')),{threshold:.1});
document.querySelectorAll('.rev').forEach(e=>o.observe(e));
