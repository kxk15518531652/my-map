// 文字和图形用相同的 id 配对。点击区始终固定，不跟随放大动画。
const $=id=>document.getElementById(id);
const items=geometry.map(g=>({...g,...buildingContent.find(b=>b.id===g.id)}));
document.documentElement.style.setProperty('--hover-scale',settings.hoverScale);
function svg(tag,attrs,parent){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
  parent.append(node);return node;
}
const art=svg('g',{'pointer-events':'none'},$('spots')),hits=svg('g',{},$('spots'));
function activate(i){
  [...art.children].forEach((g,j)=>g.classList.toggle('active',j===i));
}
items.forEach((b,i)=>{
  const {x,y,w,h,cx,top,bottom}=b;
  const shape={d:b.outline,transform:'translate('+x+' '+y+') scale('+w/b.iw+' '+h/b.ih+')'};
  // 使用底板遮住原建筑，再从同一处放大透明图。共用 PNG 的两栋楼分别裁切。
  const clip=svg('clipPath',{id:'cut'+i},$('defs'));
  svg('path',shape,clip);
  const mask={'clip-path':'url(#cut'+i+')'};
  const group=svg('g',{class:'visual'},art);
  svg('use',{href:'#base',class:'erase',...mask},group);
  const sprite=svg('g',{class:'sprite'},group);
  sprite.style.transformBox='view-box';
  sprite.style.transformOrigin=cx+'px '+bottom+'px';
  svg('image',{href:b.img,x,y,width:w,height:h,preserveAspectRatio:'none',...(['yifu','graduate'].includes(b.id)?mask:{})},sprite);
  // 七舍与团结楼在同一张宽图两端，仅隔离远处的另一组，保留各自完整原画。
  if(['d7','t56'].includes(b.id)){
    const box=svg('clipPath',{id:'half'+i},$('defs'));
    svg('rect',{x:b.id==='d7'?900:0,y:0,width:900,height:1448},box);
    sprite.firstChild.setAttribute('clip-path','url(#half'+i+')');
  }
  const label=svg('g',{class:'label',transform:'translate('+cx+' '+(top-12-(bottom-top)*(settings.hoverScale-1))+')'},group);
  const width=b.name.length*28+42;
  label.setAttribute('transform','translate('+Math.max(width/2+5,Math.min(2043-width/2,cx))+' '+Math.max(49,top-12-(bottom-top)*(settings.hoverScale-1))+')');
  svg('rect',{x:-width/2,y:-46,width,height:46,rx:23,fill:(b.desc||b.id==='side')?'#205744':'#695134'},label);
  svg('text',{x:0,y:-14,fill:'#fffdeb','text-anchor':'middle','font-size':27,'font-weight':600},label).textContent=b.name;
  const hit=svg('path',{...shape,class:'spot',fill:'transparent','pointer-events':'fill',tabindex:0,role:'button','aria-label':b.name},hits);
  hit.onpointerenter=hit.onfocus=()=>activate(i);
  hit.onpointerleave=hit.onblur=()=>activate(null);
  if(!b.desc&&b.id!=='side'){
    hit.style.cursor='default';hit.removeAttribute('tabindex');hit.setAttribute('role','img');
    hit.onclick=e=>{if(e.pointerType==='touch'){activate(i);setTimeout(()=>{if(group.classList.contains('active'))activate(null)},2000)}};
    return;
  }
  const target=b.id==='side'?items.find(it=>it.id==='courts'):b;
  hit.onclick=()=>showDetail(target);
  hit.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();showDetail(target)}};
});
// 按用途分组，侧栏和地图共用同一套详情页。
const groups={'运动场地':'courts football track','校园地标':'gate heping monument ox thinker pavilion grove','校园生活':'canteen third staff happy post dorm','阅读与文化':'library book archive hall art','教学与科研':'graduate yifu business info nobel materials sensor'};
for(const [name,ids] of Object.entries(groups)){
 const block=document.createElement('div'),heading=document.createElement('h3');
 heading.textContent=name;block.append(heading);$('choices').append(block);
 for(const id of ids.split(' ')){
   const i=items.findIndex(b=>b.id===id),b=items[i],btn=document.createElement('button');
   const thumb=new Image();thumb.src=b.img;thumb.alt='';
   btn.append(thumb,b.name);
   btn.onmouseenter=btn.onfocus=()=>activate(i);
   btn.onmouseleave=btn.onblur=()=>activate(null);
   btn.onclick=()=>{panel(false);showDetail(b)};
   block.append(btn);
 }
}
$('search').oninput=()=>{
 const q=$('search').value.trim();
 for(const block of $('choices').children){
   for(const btn of block.querySelectorAll('button'))btn.hidden=!btn.textContent.includes(q);
   block.hidden=!block.querySelector('button:not([hidden])');
 }
 $('empty').hidden=!!$('choices').querySelector('button:not([hidden])');
};
function panel(on){$('directory').classList.toggle('opened',on);$('list').setAttribute('aria-expanded',on)}
$('list').onclick=()=>panel(true);$('exit').onclick=()=>panel(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')panel(false)});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('aside,#list'))panel(false)});
// 照片和文字都保存在本地，只有打开出处才需要联网。
function link([name,url]){
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=name+' ↗';return a;
}
function showDetail(b){
  activate(null);playClick();
  $('title').textContent=b.name;
  $('category').textContent=b.category+'  /  CAMPUS STORIES';
  $('desc').textContent=b.desc;
  const photo=new Image();photo.alt=b.caption;photo.src=b.photo;
  $('photo').replaceChildren(photo);
  $('credit').replaceChildren(b.caption,b.online?link(['照片出处',b.sources[0][1]]):'原项目供图');
  $('extra').replaceChildren();
  if(b.second){
    const img=new Image();img.src=b.second;img.alt=b.secondCaption;
    const box=document.createElement('div');box.className='photo';box.append(img);
    $('extra').append(box,b.secondCaption,'　',link(['照片出处',b.sources[1][1]]));
  }
  $('source').replaceChildren('参考资料　',...b.sources.map(link));
  $('detail').showModal();$('detail').scrollTop=0;
}

$('close').onclick=$('back').onclick=()=>$('detail').close();

for(const d of document.querySelectorAll('dialog')){
 d.onclick=e=>{if(e.target===d)d.close()};
 d.onclose=()=>{if(!document.querySelector('.spot:hover'))activate(null)};
}
// 缩放时尽量保持同一中心点，点击百分比回到全图。
const stage=$('stage'),mapNode=$('map');
let zoom=1;
function resize(z){
 const x=zoom<=1?.5:(stage.scrollLeft+stage.clientWidth/2)/mapNode.clientWidth;
 const y=(stage.scrollTop+stage.clientHeight/2)/mapNode.clientHeight;
 zoom=Math.max(.5,Math.min(2,z));
 mapNode.style.width=$('fit').textContent=zoom*100+'%';
 stage.scrollLeft=x*mapNode.clientWidth-stage.clientWidth/2;
 stage.scrollTop=y*mapNode.clientHeight-stage.clientHeight/2;
 $('minus').disabled=zoom===.5;
 $('plus').disabled=zoom===2;
}
$('plus').onclick=()=>resize(zoom+.25);
$('minus').onclick=()=>resize(zoom-.25);
$('fit').onclick=()=>{resize(1);stage.scrollTop=0};
$('fit').title='恢复 100%';
// 全图标注与原图使用同一坐标系，切换时不改变点击轮廓。
$('names').onclick=()=>{
 const on=$('map').classList.toggle('named');
 $('names').setAttribute('aria-pressed',String(on));
 $('names').querySelector('span').textContent=on?'ON':'OFF';
 playClick();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   $('names').animate([{transform:'scale(.94)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:290});
};
