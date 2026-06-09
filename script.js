let speed=0;const max=100;const el=document.getElementById('speed');
const interval=setInterval(()=>{speed++;el.textContent=speed;if(speed>=max)clearInterval(interval);},20);
