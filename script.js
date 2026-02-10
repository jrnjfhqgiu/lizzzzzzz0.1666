document.addEventListener('DOMContentLoaded', () => {
  const niveles = ['inicio','nivel1','nivel2','nivel3','nivel4','nivel5'];
  let nivelActual = 'inicio';

  function mostrarNivel(nivel){
    niveles.forEach(n => {
      const el = document.getElementById(n);
      if(el) el.classList.remove('active');
    });
    const nuevo = document.getElementById(nivel);
    if(nuevo){
      nuevo.classList.add('active');
      nivelActual = nivel;
      if(nivel==='nivel1') initPuzzle();
      if(nivel==='nivel2') initSopa();
      if(nivel==='nivel3') initCorazones();
      if(nivel==='nivel4') initContador();
      if(nivel==='nivel5') initPantallaFinal();
    }
  }

  document.getElementById('btnEmpezar')?.addEventListener('click', () => mostrarNivel('nivel1'));
  document.querySelectorAll('.btnContinuar').forEach(btn => btn.addEventListener('click', ()=>{
    const next = btn.dataset.next;
    if(next) mostrarNivel(next);
  }));

  /***** NIVEL 1: Puzzle *****/
  function initPuzzle(){
    const container = document.getElementById('puzzleContainer');
    container.innerHTML='';
    const filas=4, columnas=4;
    const total=filas*columnas;
    let piezas=[];
    for(let i=0;i<total;i++){
      let div=document.createElement('div');
      div.classList.add('pieza');
      div.style.backgroundImage='url(foto.jpg)';
      div.style.backgroundSize=`${columnas*100}% ${filas*100}%`;
      div.style.backgroundPosition=`${(i%columnas)*(100/(columnas-1))}% ${(Math.floor(i/columnas)*(100/(filas-1)))}%`;
      div.dataset.index=i;
      piezas.push(div);
    }
    piezas.sort(()=>Math.random()-0.5);
    piezas.forEach(p=>container.appendChild(p));
    let primera=null;
    container.addEventListener('click', e=>{
      if(!e.target.classList.contains('pieza')) return;
      if(!primera){ primera=e.target; primera.style.transform='scale(1.1)'; }
      else{
        let temp=primera.dataset.index;
        primera.dataset.index=e.target.dataset.index;
        e.target.dataset.index=temp;
        let bgTemp=primera.style.backgroundPosition;
        primera.style.backgroundPosition=e.target.style.backgroundPosition;
        e.target.style.backgroundPosition=bgTemp;
        primera.style.transform='scale(1)'; primera=null;
        const completado=Array.from(container.children).every((c,idx)=>c.dataset.index==idx);
        if(completado) document.getElementById('nivel1Frase').classList.remove('oculto');
      }
    });
    document.getElementById('nivel1Frase').classList.add('oculto');
  }

  /***** NIVEL 2: Sopa de letras grande y variada *****/
  function initSopa(){
    const container=document.getElementById('sopaContainer');
    container.innerHTML='';
    const palabras=["ENTRETODAS","LASPERSONAS","DELMUNDO","SIEMPRE","TEELEGIRIA","TI"];
    const gridSize=12;
    let grid=Array.from({length:gridSize},()=>Array.from({length:gridSize},()=>String.fromCharCode(65+Math.floor(Math.random()*26))));

    // Colocar palabras en grid al azar (horizontal, vertical o invertida)
    palabras.forEach(p=>{
      let placed=false;
      while(!placed){
        let dir=Math.floor(Math.random()*4); //0 horiz,1 horiz inv,2 vert,3 vert inv
        let row=Math.floor(Math.random()*gridSize);
        let col=Math.floor(Math.random()*gridSize);
        if(dir===0 && col+p.length<=gridSize){
          for(let i=0;i<p.length;i++) grid[row][col+i]=p[i];
          placed=true;
        } else if(dir===1 && col-p.length>=-1){
          for(let i=0;i<p.length;i++) grid[row][col-i]=p[i];
          placed=true;
        } else if(dir===2 && row+p.length<=gridSize){
          for(let i=0;i<p.length;i++) grid[row+i][col]=p[i];
          placed=true;
        } else if(dir===3 && row-p.length>=-1){
          for(let i=0;i<p.length;i++) grid[row-i][col]=p[i];
          placed=true;
        }
      }
    });

    document.addEventListener('DOMContentLoaded', () => {
  const niveles = ['inicio','nivel1','nivel2','nivel3','nivel4','nivel5'];
  let nivelActual = 'inicio';

  function mostrarNivel(nivel){
    niveles.forEach(n => {
      const el = document.getElementById(n);
      if(el) el.classList.remove('active');
    });
    const nuevo = document.getElementById(nivel);
    if(nuevo){
      nuevo.classList.add('active');
      nivelActual = nivel;
      if(nivel==='nivel1') initPuzzle();
      if(nivel==='nivel2') initSopa();
      if(nivel==='nivel3') initCorazones();
      if(nivel==='nivel4') initContador();
      if(nivel==='nivel5') initPantallaFinal();
      if(nivel==='inicio') reproducirMusica();
    }
  }

  function reproducirMusica(){
    const musica = document.getElementById('musicaFondo');
    musica.play().catch(()=>console.log("Permite reproducir la música"));
  }

  document.getElementById('btnEmpezar')?.addEventListener('click', () => mostrarNivel('nivel1'));
  document.querySelectorAll('.btnContinuar').forEach(btn => btn.addEventListener('click', ()=>{
    const next = btn.dataset.next;
    if(next) mostrarNivel(next);
  }));

  /***** NIVEL 1: Puzzle *****/
  function initPuzzle(){
    const container = document.getElementById('puzzleContainer');
    container.innerHTML='';
    const filas=4, columnas=4;
    const total=filas*columnas;
    let piezas=[];
    for(let i=0;i<total;i++){
      let div=document.createElement('div');
      div.classList.add('pieza');
      div.style.backgroundImage='url(foto.jpg)';
      div.style.backgroundSize=`${columnas*100}% ${filas*100}%`;
      div.style.backgroundPosition=`${(i%columnas)*(100/(columnas-1))}% ${(Math.floor(i/columnas)*(100/(filas-1)))}%`;
      div.dataset.index=i;
      piezas.push(div);
    }
    piezas.sort(()=>Math.random()-0.5);
    piezas.forEach(p=>container.appendChild(p));
    let primera=null;
    container.addEventListener('click', e=>{
      if(!e.target.classList.contains('pieza')) return;
      if(!primera){ primera=e.target; primera.style.transform='scale(1.1)'; }
      else{
        let temp=primera.dataset.index;
        primera.dataset.index=e.target.dataset.index;
        e.target.dataset.index=temp;
        let bgTemp=primera.style.backgroundPosition;
        primera.style.backgroundPosition=e.target.style.backgroundPosition;
        e.target.style.backgroundPosition=bgTemp;
        primera.style.transform='scale(1)'; primera=null;
        const completado=Array.from(container.children).every((c,idx)=>c.dataset.index==idx);
        if(completado) document.getElementById('nivel1Frase').classList.remove('oculto');
      }
    });
    document.getElementById('nivel1Frase').classList.add('oculto');
  }

  /***** NIVEL 2: Sopa de letras grande *****/
  function initSopa(){
    const container=document.getElementById('sopaContainer');
    container.innerHTML='';
    const palabras=["ENTRETODAS","LASPERSONAS","DELMUNDO","SIEMPRE","TEELEGIRIA","TI"];
    const gridSize=12;
    let grid=Array.from({length:gridSize},()=>Array.from({length:gridSize},()=>String.fromCharCode(65+Math.floor(Math.random()*26))));

    // colocar palabras al azar (horizontal, vertical, invertidas)
    palabras.forEach(p=>{
      let placed=false;
      while(!placed){
        let dir=Math.floor(Math.random()*4); //0 horiz,1 horiz inv,2 vert,3 vert inv
        let row=Math.floor(Math.random()*gridSize);
        let col=Math.floor(Math.random()*gridSize);
        if(dir===0 && col+p.length<=gridSize){ for(let i=0;i<p.length;i++) grid[row][col+i]=p[i]; placed=true; }
        else if(dir===1 && col-p.length>=-1){ for(let i=0;i<p.length;i++) grid[row][col-i]=p[i]; placed=true; }
        else if(dir===2 && row+p.length<=gridSize){ for(let i=0;i<p.length;i++) grid[row+i][col]=p[i]; placed=true; }
        else if(dir===3 && row-p.length>=-1){ for(let i=0;i<p.length;i++) grid[row-i][col]=p[i]; placed=true; }
      }
    });

    let spanLetras=[];
    for(let r=0;r<gridSize;r++){
      let div=document.createElement('div');
      for(let c=0;c<gridSize;c++){
        let letra=document.createElement('span');
        letra.textContent=grid[r][c];
        letra.addEventListener('click', ()=>{
          if(palabras.some(p=>p.includes(letra.textContent))) letra.classList.add('correct');
          else letra.classList.add('incorrect');
          let todas=palabras.every(p=>{
            return Array.from(container.querySelectorAll('span.correct')).some(s=>p.includes(s.textContent));
          });
          if(todas) document.getElementById('nivel2Frase').classList.remove('oculto');
        });
        div.appendChild(letra);
        spanLetras.push(letra);
      }
      container.appendChild(div);
    }

    // Estrellitas
    for(let i=0;i<15;i++){
      let star=document.createElement('div');
      star.classList.add('estrellita');
      star.style.top=Math.random()*400+'px';
      star.style.left=Math.random()*window.innerWidth+'px';
      star.textContent='★';
      container.appendChild(star);
    }
    document.getElementById('nivel2Frase').classList.add('oculto');
  }

  /***** NIVEL 3: Corazones flotantes *****/
  function initCorazones(){
    const container=document.getElementById('corazonesContainer');
    container.innerHTML='';
    const palabras="MI AMOR POR TI ES TAN GRANDE QUE PUEDE CON TODO".split(' ');

    palabras.forEach(p=>{
      let c=document.createElement('div');
      c.classList.add('corazon');
      c.textContent=p;
      container.appendChild(c);
      c.style.top=Math.random()*350+'px';
      c.style.left=Math.random()*500+'px';
      let speedX=(Math.random()*2)+0.5;
      let speedY=(Math.random()*2)+0.5;
      let dirX=Math.random()>0.5?1:-1;
      let dirY=Math.random()>0.5?1:-1;
      function mover(){
        let top=parseFloat(c.style.top); let left=parseFloat(c.style.left);
        if(top<0||top>350) dirY*=-1;
        if(left<0||left>window.innerWidth-100) dirX*=-1;
        c.style.top=(top+dirY*speedY)+'px';
        c.style.left=(left+dirX*speedX)+'px';
        requestAnimationFrame(mover);
      } mover();
      c.addEventListener('click',()=>{
        c.remove();
        if(container.children.length===0) document.getElementById('nivel3Frase').classList.remove('oculto');
      });
    });
  }

  /***** NIVEL 4: Contador 16s *****/
  function initContador(){
    const display=document.getElementById('contador'); let tiempo=16;
    display.textContent=tiempo;
    let intervalo=setInterval(()=>{
      tiempo--; display.textContent=tiempo;
      if(tiempo<=0){ clearInterval(intervalo); document.getElementById('nivel4Frase').classList.remove('oculto'); }
    },1000);
    function reiniciar(){
      tiempo=16; display.textContent=tiempo;
      clearInterval(intervalo);
      intervalo=setInterval(()=>{
        tiempo--; display.textContent=tiempo;
        if(tiempo<=0){ clearInterval(intervalo); document.getElementById('nivel4Frase').classList.remove('oculto'); }
      },1000);
      document.addEventListener('click', reiniciar,{once:true});
    }
    document.addEventListener('click', reiniciar,{once:true});
  }

  /***** NIVEL 5: Pantalla final *****/
  function initPantallaFinal(){
    const btnSi=document.getElementById('btnSi');
    const btnNo=document.getElementById('btnNo');
    const mensaje=document.getElementById('mensajeFinal');
    const pantalla=document.getElementById('nivel5');

    btnNo.style.position='absolute'; btnNo.style.top='200px'; btnNo.style.left='200px';
    btnNo.style.transform='scale(1)'; btnSi.style.transform='scale(1)';

    for(let i=0;i<20;i++){
      let heart=document.createElement('div');
      heart.classList.add('corazonFlotante');
      heart.textContent='❤️';
      heart.style.top=Math.random()*400+'px';
      heart.style.left=Math.random()*window.innerWidth+'px';
      pantalla.appendChild(heart);
    }

    btnNo.addEventListener('click',()=>{
      btnNo.style.transform='scale(0.7)';
      btnNo.style.top=Math.random()*300+'px';
      btnNo.style.left=Math.random()*500+'px';
      btnSi.style.transform='scale('+(parseFloat(btnSi.style.transform.replace('scale(','').replace(')',''))+0.1)+')';
    });

    btnSi.addEventListener('click',()=>{
      mensaje.classList.remove('oculto');
      btnSi.style.display='none'; btnNo.style.display='none';
    });
  }

  /***** Corazones flotantes inicio *****/
  const inicioContainer=document.getElementById('corazonesInicio');
  for(let i=0;i<20;i++){
    let heart=document.createElement('div');
    heart.classList.add('corazonFlotante');
    heart.textContent='❤️';
    heart.style.top=Math.random()*400+'px';
    heart.style.left=Math.random()*window.innerWidth+'px';
    inicioContainer.appendChild(heart);
  }

});
