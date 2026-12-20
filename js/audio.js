// 音乐与点击音效：使用独立音频文件，方便直接替换。
const bgm=new Audio(settings.music);
bgm.loop=true; bgm.volume=settings.volume;
const clickSound=new Audio(settings.click); clickSound.volume=0.5;
const musicButton=document.querySelector('#music');
let wanted=true;
function startMusic(){if(wanted)bgm.play().catch(()=>{});}
bgm.addEventListener('play',()=>musicButton.textContent='♫ 暂停音乐');
bgm.addEventListener('pause',()=>musicButton.textContent='♫ 开启音乐');
musicButton.onclick=()=>{if(!bgm.paused){wanted=false;bgm.pause()}else{wanted=true;startMusic()}};
// 浏览器禁止自动播放时，等待首次用户操作。
document.addEventListener('pointerdown',e=>{if(e.target!==musicButton)startMusic()});
document.addEventListener('keydown',startMusic);
startMusic();
function playClick(){clickSound.currentTime=0;clickSound.play().catch(()=>{});}
