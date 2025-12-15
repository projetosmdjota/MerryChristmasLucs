(function(){
  const holder = document.querySelector('.snow');
  if(!holder) return;
  const snowChars = ['❄️','❅','❆','✶'];
  const count = 38;

  for(let i=0;i<count;i++){
    const s = document.createElement('div');
    s.className = 'snowflake';
    s.textContent = snowChars[Math.floor(Math.random()*snowChars.length)];

    const left = Math.random()*100;            // vw
    const size = 10 + Math.random()*16;        // px
    const fallDur = 6 + Math.random()*10;      // s
    const driftDur = 3 + Math.random()*6;      // s
    const delay = Math.random()*-12;           // negative delay so it starts mid-animation
    const opacity = 0.35 + Math.random()*0.55;

    s.style.left = left + 'vw';
    s.style.fontSize = size + 'px';
    s.style.opacity = opacity;
    s.style.animationDuration = fallDur + 's, ' + driftDur + 's';
    s.style.animationDelay = delay + 's, ' + (delay/2) + 's';

    holder.appendChild(s);
  }
})();
