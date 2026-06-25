document.addEventListener('DOMContentLoaded', ()=>{
  const hero = document.querySelector('.hero');
  if(hero){
    hero.addEventListener('mousemove', (e)=>{
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const posX = 50 + (x - 0.5) * 4;
      const posY = 50 + (y - 0.5) * 2;
      hero.style.backgroundPosition = `${posX}% ${posY}%`;
    });

    hero.addEventListener('mouseleave', ()=>{ hero.style.backgroundPosition = 'center center'; });
  }
});
