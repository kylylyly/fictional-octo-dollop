'use strict';
// Each puzzle begins after seven deliveries. Red has the last stone.
const puzzles=[
 {name:['绕过守卫','Thread the gate'],goal:['绕过中线守卫，红壶进白心，且不碰壶。','Curl into the button without contact.'],red:[[156,161],[305,224],[331,302]],blue:[[220,349],[254,179],[118,235],[190,269]],ends:[[1,0],[0,1]],
  clear:(s,r)=>s.t===0&&!active.out&&!active.hit&&dist(active)<=23},
 {name:['借力推壶','Raise to win'],goal:['推中前方红壶，让它成为离圆心最近的壶。','Raise the marked red to shot stone.'],red:[[220,313],[103,194],[274,281]],blue:[[248,171],[179,143],[328,217],[148,299]],ends:[[0,2],[2,0]],
  clear:s=>s.t===0&&!anchor.out&&dist(anchor)<startDistance-1&&s.win[0]===anchor},
 {name:['一击双飞','Double takeout'],goal:['将金圈蓝壶都击出大本营，红队至少得 2 分。','Clear both marked blues from the house and score 2+.'],red:[[99,150],[90,265],[141,355]],blue:[[350,236],[345,198],[70,180],[105,313]],ends:[[1,0],[0,2]],
  clear:s=>s.t===0&&s.n>=2&&targets.slice(0,2).every(o=>o.out||dist(o)>H+R)}
]
let challenge=-1,matchSave=null,anchor=null,targets=[],startDistance=0,cleared=[false,false,false],attempts=[0,0,0]
function puzzleMenu(){
 if(phase!=='aim'||replayShot)return
 $('puzzles').hidden=false;drag=null;held=false
 $('pTitle').textContent=zh('最后一壶','Last-stone challenges')
 $('pSub').textContent=zh('每关只有一壶。可反复挑战，不影响原比赛。','One stone left. Retry freely, then resume your match.')
 $('pList').replaceChildren()
 puzzles.forEach((p,i)=>{
  const el=document.createElement('button')
  el.className='challengeCard'
  el.innerHTML='<canvas width="200" height="200"></canvas><div><strong>'+ (cleared[i]?'✓ ':'0'+(i+1)+' · ')+p.name[+english]+'</strong><small>'+p.goal[+english]+'</small></div>'
  const c=el.firstChild.getContext('2d');c.scale(.52,.52);c.translate(-28,-13)
  c.drawImage(frozen,0,0,440,800)
  for(let [t,stones] of [p.red,p.blue].entries())for(let [x,y] of stones)stone(c,{x,y,t},18)
  el.onclick=()=>loadPuzzle(i);$('pList').append(el)
 })
 $('backMatch').textContent=zh('继续常规赛','Resume match')
}
function loadPuzzle(i){
 if(!matchSave)matchSave={rocks,pts,historyRows,hammer,turn,count,spin,angle,power,recent}
 challenge=i;attempts[i]++;$('puzzles').hidden=true;$('overlay').hidden=true
 const p=puzzles[i]
 rocks=[p.red,p.blue].flatMap((list,t)=>list.map(([x,y])=>({...nextRock(t,0,1,0),x,y,u:0,v:0,rot:(x+y)*.05})))
 anchor=rocks[0];startDistance=dist(anchor);targets=rocks.filter(o=>o.t===1)
 pts=[p.ends[0][0]+p.ends[1][0],p.ends[0][1]+p.ends[1][1]]
 historyRows=p.ends.map(a=>a.slice());count=[3,4];hammer=turn=0;ended=gameOver=false
 trails=[];sparks=[];recent=[];$('watch').disabled=true;startTurn();power=425;meter()
}
function resumeMatch(){
 $('puzzles').hidden=true;$('overlay').hidden=true
 if(!matchSave)return
 let m=matchSave;challenge=-1;matchSave=null
 ;({rocks,pts,historyRows,hammer,turn,count,recent}=m)
 trails=[];sparks=[];ended=gameOver=false;startTurn()
 spin=m.spin;angle=m.angle;power=m.power;$('watch').disabled=!recent.length;refresh()
}
function coaching(i){
 return [
 zh('试试向右瞄准，左旋绕回白心。','Aim right and curl left around the guard.'),
 zh('正碰红壶，留足推它进圆心的力量。','Hit the red squarely with enough weight to reach the button.'),
 zh('用大力斜擦前壶，让投出的壶继续撞向后壶。','Use high weight. Clip the front blue and roll into the second.')
 ][i]
}
function settlePuzzle(s){
 const i=challenge,win=puzzles[i].clear(s)
 cleared[i]||=win
 const next=cleared.findIndex(v=>!v)
 const nextFn=win?(next<0?resumeMatch:()=>loadPuzzle(next)):()=>loadPuzzle(i)
 const title=win?zh('挑战成功！','Challenge cleared!'):zh('再试一壶','Try another line')
 const sub=win?(next<0?zh('三关全通！','All three cleared!'):zh('下一关','Next challenge')):zh('重新挑战','Retry')
 const text=win?zh('已通过 ','Cleared ')+cleared.filter(Boolean).length+' / 3':coaching(i)
 modal(title,'<p>'+text+'</p>',sub,nextFn,false)
 $('mt').textContent=title;$('body').innerHTML='<div class="big">'+pts[0]+' : '+pts[1]+'</div><p>'+text+'</p><button class="alt" id="reviewTry">⟲ '+zh('检查这次投壶','Review shot')+'</button>'
 $('reviewTry').onclick=()=>startReview()
 $('yes').textContent=win&&next<0?zh('返回常规赛','Resume match'):sub
 $('no').hidden=false;$('no').textContent=zh('退出挑战','Leave challenge')
 fx(win?440:200,.28,.04,win?970:92)
}
function showClutchUI(){
 const inTrial=challenge>=0
 $('clutch').textContent=inTrial?zh('换关','Levels'):zh('残局挑战','Challenges')
 $('clutch').disabled=phase!=='aim'
 document.querySelector('.badge').textContent=inTrial?zh('残局 ','Trial ')+(challenge+1):zh('人机对战','VS AI')
 $('no').textContent=zh('继续比赛','Resume')
 if(inTrial){
 const p=puzzles[challenge]
 $('tactic').textContent=p.goal[+english]
 if(phase==='aim'){$('title').textContent=p.name[+english];$('hint').textContent=p.goal[+english]}
 }
 $('preview').hidden=phase!=='aim'
}
function showShotEstimate(s){
 const t=zh('不扫冰预计','No sweep')+'   '+(s.n?team(s.t)+' +'+s.n:zh('空局','Blank'))
 if($('preview').textContent!==t)$('preview').textContent=t
 $('preview').style.color=s.t===0?'#ff9b9c':s.t===1?'#a1d6ff':'#bcd6e4'
}
function markChallengeTarget(c){
 if(challenge<0||phase!=='aim')return
 if(challenge===0){circle(c,X,Y,22,'#71ffe499','#042d48',2);circle(c,X,Y,6,'#064059')}
 if(challenge===1){circle(c,anchor.x,anchor.y,21,null,'#073052',4);circle(c,anchor.x,anchor.y,21,null,'#ffe37b',2)}
 if(challenge===2)for(let o of targets.slice(0,2))circle(c,o.x,o.y,20,null,'#ffa72a',2.5)
}
$('clutch').onclick=puzzleMenu;$('backMatch').onclick=resumeMatch
$('pClose').onclick=()=>{$('puzzles').hidden=true}



