'use strict';
function modal(title,body,yes,fn,cancel=true){
 $('overlay').classList.toggle('result',phase==='end')
 held=false;drag=null;$('overlay').hidden=false;$('mt').textContent=title;$('body').innerHTML=body;$('yes').textContent=yes;$('no').hidden=!cancel;confirmFn=fn;if(challenge<0||phase!=='end')translateDialog()
}
function dismiss(){if(challenge>=0&&phase==='end')return resumeMatch();if(!$('no').hidden)$('overlay').hidden=true}
$('yes').onclick=()=>{$('overlay').hidden=true;confirmFn()}
$('no').onclick=dismiss
$('help').onclick=()=>modal('冰壶怎么玩？','<p><b>01　投壶</b><br>你执红壶。往上拖动红壶，或直接在目标位置按下并微调，松手投出。虚线显示预计路线，首次碰撞处会标出接触点。</p><p><b>02　旋转与扫冰</b><br>出手前选左旋或右旋，可绕过挡路的壶。滑行时按住冰面、扫冰键或空格，可让壶滑得更直、更远。橙线为未扫冰路线，增距以冰壶直径为单位估算，碰撞后停止扫冰。</p><p><b>03　得分</b><br>每局各投 4 壶。碰到大本营外圈即有资格计分，只有比对方最近一壶更靠近圆心的壶才得分，每壶 1 分，金边标记暂计得分壶。未完全越过红线且未碰壶或出界的壶移除。</p><p><b>04　后手</b><br>Hammer 代表本局最后投壶权。得分方下局先投，平局保留后手。3 局总分高者胜，平分加局。</p>','明白了',()=>{},false)
$('restart').onclick=()=>modal('重新开始？','<p>当前比分和局数将清零，重新开始一场比赛。</p>','重新开始',init)
$('sound').onclick=()=>{wake();sound=!sound;$('waves').setAttribute('d',sound?'M16 9q3 3 0 6m3-9q6 6 0 12':'M16 10l5 5m0-5-5 5');$('sound').setAttribute('aria-pressed',sound);fx(460)}
for(let b of document.querySelectorAll('[data-spin]'))b.onclick=()=>{if(phase==='aim'){spin=Number(b.dataset.spin);refresh()}}
function point(e){let r=ice.getBoundingClientRect();return {x:(e.clientX-r.left)*440/r.width,y:(e.clientY-r.top)*800/r.height}}
function aimAt(m){
 let dx=m.x-X,dy=S-m.y
 power=clamp(D(dx,dy),128,710)
 angle=clamp(Math.atan2(dx,Math.max(80,dy))-(drag?.delta?spin*K*power*.396667:0),-.49,.49)
 meter()
}
ice.onpointerdown=e=>{
 if(replayShot||!e.isPrimary||e.button!==0||!$('overlay').hidden)return
 wake();ice.setPointerCapture(e.pointerId)
 if(phase==='fly'&&!turn){held=true;return}
 if(phase!=='aim')return
 let m=point(e);let ghost=projectCurl(angle,power,spin,power)
 drag={...m,fromBase:m.y>650,delta:D(m.x-ghost.x,m.y-ghost.y)<35?spin*K*power*.5:0}
 if(!drag.fromBase)aimAt(m)
}
ice.onpointermove=e=>{
 if(!e.isPrimary||!drag||phase!=='aim')return
 let m=point(e);if(drag.fromBase){if(D(m.x-drag.x,m.y-drag.y)<6)return;aimAt({x:X+m.x-drag.x,y:S-Math.abs(m.y-drag.y)})}else aimAt(m)
}
ice.onpointerup=e=>{if(!e.isPrimary)return;held=false;if(drag&&phase==='aim'){let m=point(e);if(drag.fromBase&&D(m.x-drag.x,m.y-drag.y)<8){drag=null;return}releaseStone()}}
function release(){drag=null;held=false}
ice.onpointercancel=release;window.addEventListener('blur',release)
$('action').onpointerdown=e=>{wake();if(phase==='fly'&&!turn){held=true;e.currentTarget.setPointerCapture(e.pointerId)}}
$('action').onpointerup=$('action').onpointercancel=()=>held=false
$('action').onclick=()=>{wake();if(phase==='aim')releaseStone()}
document.addEventListener('keydown',e=>{if(!$('puzzles').hidden){if(e.key==='Escape')$('pClose').click();return}
 if(replayShot){if(e.key==='Escape')$('closeReview').click();if(e.code==='Space'){e.preventDefault();$('play').click()}return}
 if(!$('overlay').hidden){if(e.key==='Escape')dismiss();else if(e.key==='Enter'&&!e.repeat){e.preventDefault();$('yes').click()}return}
 if(e.code==='Space'){e.preventDefault();if(!turn&&phase==='fly')held=true;return}
 if(phase!=='aim')return
 if(['KeyQ','KeyE','KeyW'].includes(e.code)){spin={KeyQ:-1,KeyW:0,KeyE:1}[e.code];refresh()}
 if(e.key.startsWith('Arrow')){e.preventDefault();angle=clamp(angle+({'ArrowLeft':-.009,'ArrowRight':.009}[e.key]||0),-.49,.49);power=clamp(power+({'ArrowUp':5,'ArrowDown':-5}[e.key]||0),128,710);meter()}
 if(e.key==='Enter'&&!e.repeat&&(!e.target.closest('button')||e.target.matches('#action,[data-spin],[data-plan]'))){e.preventDefault();wake();releaseStone()}
})
document.addEventListener('keyup',e=>{if(e.code==='Space')held=false})
init();localize();requestAnimationFrame(frame)
