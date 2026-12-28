const button = document.querySelector('button');
function celebrate() {
  document.querySelectorAll('i').forEach(el => el.remove());
  for (let n = 0; n < 110; n++) {
    const el = document.createElement('i');
    el.style.left = Math.random()*100+'%';
    el.style.background = ['#52efb1','#ffc764','#afa2ff','#ffffff','#ff8181'][n%5];
    document.body.append(el);
    const fall = el.animate([{transform:'rotate('+n+'deg)'},{transform:'translate('+ (Math.random()*240-120)+'px, 115vh) rotate(710deg) rotateY(500deg)'}],{duration:2000+Math.random()*1600,delay:Math.random()*750,easing:'ease-in'});
    fall.onfinish = () => el.remove();
  }
}
button.onclick = celebrate;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) celebrate();
