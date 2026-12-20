// 三个小彩蛋使用地图自己的坐标。每次点击都会清理上一次的动画。
const effects=svg('g',{'pointer-events':'none'},mapNode);
let cleanup;
function draw(tag,attrs,parent=effects){return svg(tag,attrs,parent)}
function motion(node,keys,duration,delay=0){
 return node.animate(keys,{duration,delay,fill:'both',easing:'ease-in-out'});
}
function sparkle(x,y,delay){
 const star=draw('path',{d:'M0 -23 Q3 -3 19 0 Q3 3 0 23 Q-3 3 -19 0 Q-3 -3 0 -23',fill:'#ffc440',stroke:'#fff', 'stroke-width':3});
 motion(star,[0,1.2,.75,0].map(k=>({transform:'translate('+x+'px,'+y+'px) scale('+k+')'})),740,delay);
}
// 读地图的小人放飞纸飞机，沿曲线绘出航迹。
function flight(){
 const route=draw('path',{d:'M1360 164 C1510 74 1280 5 1268 86 S1450 136 1433 27',fill:'none',stroke:'#d68c35','stroke-width':4,'stroke-linecap':'round','stroke-dasharray':'6 11'});
 const len=route.getTotalLength(),plane=draw('g',{});
 draw('path',{d:'M35 0 L-26 -20 -12 0 -26 20Z',fill:'#fffdf0',stroke:'#426887','stroke-width':3,'stroke-linejoin':'round'},plane);
 draw('path',{d:'M-11 0 L32 0 -16 9Z',fill:'#82b6ce'},plane);
 const frames=[];
 let prev=0;
 for(let i=0;i<=100;i++){
  const p=route.getPointAtLength(len*i/100),q=route.getPointAtLength(len*i/100+.3);
  let a=i===100?prev:Math.atan2(q.y-p.y,q.x-p.x);
  while(a-prev>Math.PI)a-=2*Math.PI;
  while(a-prev< -Math.PI)a+=2*Math.PI;
  prev=a;
  frames.push({transform:'translate('+p.x+'px,'+p.y+'px) rotate('+a+'rad)',opacity:Math.min(1,i/6,(100-i)/5)});
 }
 motion(plane,frames,1620);
 const trail=motion(route,[{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.8},{opacity:0}],1900);
 const mask=draw('mask',{id:'trailReveal',maskUnits:'userSpaceOnUse',x:1200,y:0,width:320,height:230});
 const line=draw('path',{d:route.getAttribute('d'),fill:'none',stroke:'white','stroke-width':12,'stroke-dasharray':len+' '+len},mask);
 route.setAttribute('mask','url(#trailReveal)');
 motion(line,[{strokeDashoffset:String(len)},{strokeDashoffset:'0'}],1620);
 sparkle(1435,37,1320);
}
// 镜头闪光，弹出一张正校门的拍立得。
function snap(){
 const flash=draw('circle',{cx:126,cy:1066,r:83,fill:'#fff'});
 flash.style.transformOrigin='126px 1066px';
 motion(flash,[{transform:'scale(0)'},{transform:'scale(1)',opacity:.97,offset:.32},{transform:'scale(1.3)',opacity:0}],380);
 const frame=draw('g',{});
 draw('rect',{x:-104,y:-92,width:208,height:185,rx:6,fill:'#fffdf4',stroke:'#d4bd90','stroke-width':3},frame);
 const photo=draw('svg',{x:-93,y:-81,width:186,height:136,viewBox:'344 914 334 302',preserveAspectRatio:'xMidYMid slice',overflow:'hidden'},frame);
 draw('use',{href:'#scene'},photo);
 draw('text',{y:80,'font-size':19,fill:'#43614a','text-anchor':'middle'},frame).textContent='华理 · 正校门';
 motion(frame,[[130,1065,0,-18],[250,1016,1.08,8],[250,1024,1,5],[250,1024,1,5],[250,996,0,0]].map(([x,y,s,a])=>({transform:'translate('+x+'px,'+y+'px) scale('+s+') rotate('+a+'deg)'})),2050,150);
 sparkle(156,960,540);sparkle(340,1080,790);
}
// 行李箱旁的小脚印一路走到东门，最后落下一枚定位标记。
function arrive(){
 for(let i=0;i<8;i++){
  const x=1870-i*14,y=1250-i*9+(i%2?9:-9);
  const foot=draw('g',{transform:'translate('+x+' '+y+') rotate(-55)'});
  draw('ellipse',{rx:6,ry:10,fill:'#98613e'},foot);
  draw('circle',{cy:16,r:5,fill:'#98613e'},foot);
  motion(foot,[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.64},{opacity:0}],1550-i*85,i*132);
 }
 const pin=draw('g',{});
 draw('path',{d:'M0 0 Q-27 -31 -27 -46 A27 27 0 1 1 27 -46 Q27 -31 0 0',fill:'#e65344',stroke:'#fff','stroke-width':4},pin);
 draw('circle',{cy:-46,r:11,fill:'#fff'},pin);
 motion(pin,[[-90,0],[0,1],[-16,1],[0,1],[0,1],[-18,0]].map(([dy,o])=>({opacity:o,transform:'translate(1757px,'+(1176+dy)+'px)'})),1320,810);
 sparkle(1795,1118,1110);
}
for(const [name,cx,cy,rx,ry,play] of [['放飞纸飞机',1338,166,57,80,flight],['拍张纪念照',91,1087,61,78,snap],['到达东门',1924,1216,61,73,arrive]]){
 const target=draw('ellipse',{class:'person',cx,cy,rx,ry,tabindex:0,role:'button','aria-label':name},mapNode);
 draw('title',{},target).textContent=name;
 target.onclick=()=>{
  clearTimeout(cleanup);effects.replaceChildren();playClick();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){
   draw('text',{x:cx,y:cy-89,'text-anchor':'middle','font-size':24,fill:'#285747'},effects).textContent=name;
  }else play();
  cleanup=setTimeout(()=>effects.replaceChildren(),2300);
 };
 target.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();target.onclick()}};
}
