'use strict';
let recording=null, recent=[], lastPreview=null, lastKey='', replayShot, simFrame=0
function deliveryPrediction(a,p,k,simulateSweep=false){
 const clone=rocks.map(o=>({...o})),shot=nextRock(0,a,p,k)
 clone.push(shot)
 let path=[],contact=null,impact=-1,tracks=clone.map(o=>[{x:o.x,y:o.y}])
 for(let frame=0;frame<620;frame++){
   const moving=stepCurlingPhysics(clone,simulateSweep&&frame<198&&!shot.hit?shot:null,false)
   if(!contact&&shot.hit){contact={x:shot.x,y:shot.y};impact=clone.findIndex((s,i)=>i<clone.length-1&&D(s.x-shot.x,s.y-shot.y)<31)}
   if(!contact&&!shot.out&&frame%2===0)path.push({x:shot.x,y:shot.y})
   if(frame%4===0||!moving)clone.forEach((s,i)=>{let t=tracks[i];if(D(s.x-t.at(-1).x,s.y-t.at(-1).y)>.7)t.push({x:s.x,y:s.y})})
   if(!moving)break
 }
 let end=contact||path.at(-1)||shot
 const kind=contact?(impact>=0&&clone[impact].t===0?'RAISE':p-D(end.x-X,S-end.y)<42?'FREEZE':'TAKEOUT'):shot.out?'OUT':end.y>395?'SHORT':dist(end)<H+R?'DRAW':'GUARD'
 if(!shot.hit&&shot.y>395)shot.out=true
 return {path,end,tracks,impact,kind,score:scoreHouseByClosestStones(clone),shot}
}
function forecast(){
 const key=[angle,power,spin,count.join(),historyRows.length,turn].join(':')
 if(lastKey!==key){lastPreview=deliveryPrediction(angle,power,spin);lastKey=key}
 return lastPreview
}
function planLine(kind){
 if(phase!=='aim')return
 let foe=rocks.filter(o=>o.t===1).sort((a,b)=>dist(a)-dist(b))[0]
 let x=X,y=Y,extra=0
 if(kind==='guard'){y=381;x=clamp((rocks.filter(o=>o.t===0).sort((a,b)=>dist(a)-dist(b))[0]?.x||X)-10,X-62,X+62)}
 if(kind==='takeout'&&foe){x=foe.x;y=foe.y;extra=172}
 const d=D(x-X,S-y)
 power=clamp(d+extra,128,720)
 angle=Math.atan2(x-X,S-y)-spin*K*d*(.19+.206667*d/power)
 meter()
}
function route(c,points,color,width,dashes=[]){
 if(points.length<2)return
 c.save();c.beginPath();c.moveTo(points[0].x,points[0].y)
 for(let i=1;i<points.length;i++)c.lineTo(points[i].x,points[i].y)
 c.lineWidth=width;c.strokeStyle=color;c.setLineDash(dashes);c.lineCap='round';c.lineJoin='round';c.stroke();c.restore()
}
function drawImpactArrows(c,p){
 for(let i=0;i<p.tracks.length-1;i++){
 let path=p.tracks[i];if(path.length<3)continue
 let a=path[0],b=path.at(-1),length=D(b.x-a.x,b.y-a.y)
 if(length<24)continue
 let angle=Math.atan2(b.y-a.y,b.x-a.x),x=a.x+Math.cos(angle)*Math.min(length,94),y=a.y+Math.sin(angle)*Math.min(length,94)
 if(y<27)y=27
 c.save();c.translate(x,y);c.rotate(angle)
 c.beginPath();c.moveTo(-D(x-a.x,y-a.y),0);c.lineTo(0,0);c.moveTo(-10,-7);c.lineTo(0,0);c.lineTo(-10,7)
 c.lineWidth=8;c.strokeStyle='#062347';c.stroke();c.lineWidth=4;c.strokeStyle='#ffd35e';c.stroke();c.restore()
 }
}
function beginRecord(){
 let plain=deliveryPrediction(angle,power,spin)
 recording={frames:[],kind:plain.kind,path:plain.path,track:rocks.map(()=>[]).concat([[]]),impacts:[],side:turn,throw:count[turn]+1,end:historyRows.length+1,power,spin,hammer,score:pts.slice(),time:0,swept:0,bonus:0}
}
function recordPath(sw,final=false){
 let r=recording;r.time++
 if(sw){r.swept+=dt;r.bonus+=.28*dt*Math.max(0,D(active.u,active.v)+.36*A*dt)}
 if(r.time%3&&!final)return
 let frame=rocks.map(o=>({x:o.x,y:o.y,t:o.t,rot:o.rot,out:o.out}))
 r.frames.push(frame)
 frame.forEach((o,i)=>{let tr=r.track[i];tr.push({...o,sw:sw&&i===frame.length-1})})
 if(final){r.after=scoreHouseByClosestStones(frame);recent.unshift(r);recent.length=Math.min(8,recent.length);$('watch').disabled=false}
}
function startReview(i=0){
 if(!recent.length)return
 held=false;drag=null;replayShot=recent[i];$('replay').hidden=false
 $('reviewList').innerHTML=recent.map((r,j)=>'<button class="'+(r.side?'blue':'red')+(i===j?' chosen':'')+'" data-i="'+j+'">'+(r.side?'AI':'YOU')+' · '+r.throw+'</button>').join('')
 $('reviewList').querySelectorAll('button').forEach(b=>b.onclick=()=>startReview(+b.dataset.i))
 let r=replayShot
 $('summary').textContent='END '+r.end+'   /   '+r.kind+'   /   '+Math.round(r.power/7.2)+'%   /   '+(r.spin===0?'↑':r.spin>0?'↷':'↶')
 $('range').max=r.frames.length-1
 simFrame=Math.max(0,r.frames.findIndex(frame=>frame.at(-1).y<430)-4);$('play').textContent='Ⅱ';$('play').dataset.play='1'
}
function reviewFrame(delta){
 const r=replayShot,c=$('zoom').getContext('2d')
 if($('play').dataset.play==='1')simFrame+=delta*28
 if(simFrame>=r.frames.length-1){simFrame=r.frames.length-1;$('play').textContent='▶';$('play').dataset.play='0'}
 let n=Math.floor(simFrame);$('range').value=n
 c.setTransform(2,0,0,2,0,0);c.drawImage(frozen,0,0,880,860,0,0,440,430)
 if(r.swept)route(c,r.path,'#e68416',3,[3,5]);
 r.track.forEach((path,i)=>{
  if(i===r.track.length-1)route(c,path.filter((s,j)=>j<=n&&s.sw),'#3be4dc9e',24)
  let tr=path.slice(0,n+1)
  route(c,tr,'#061b38bb',5);route(c,tr,i===r.track.length-1?'#ffd05a':'#fff',2.6,[5,4])
 })
 for(let hit of r.impacts)if(hit.frame<=n){circle(c,hit.x,hit.y,8,'#ffdd60','#102942',1.7);label(c,'×',hit.x,hit.y,'bold 14px Arial','#0d2039')}
 r.frames[n].forEach(o=>{if(!o.out)stone(c,o)})
 if(n===r.frames.length-1)for(let o of r.after.win)circle(c,o.x,o.y,18,null,'#ffdf67',2.5)
 const text='END '+r.end+'    /    '+(r.side?'BLUE':'RED')+' '+r.throw+'    /    '+r.score.join(' : ')+'    /    '+(r.hammer?'BLUE':'RED')+' HAMMER'
 box(c,77,383,286,26,13,'#06263ce8');label(c,text,220,396,'bold 11px Arial','#ebffff')
}
$('watch').onclick=()=>startReview()
$('closeReview').onclick=()=>{$('replay').hidden=true;replayShot=null}
$('range').oninput=()=>{simFrame=+$('range').value;$('play').dataset.play='0';$('play').textContent='▶'}
$('play').onclick=()=>{let b=$('play'),go=b.dataset.play!=='1';if(go&&simFrame>=replayShot.frames.length-1)simFrame=0;b.dataset.play=go?'1':'0';b.textContent=go?'Ⅱ':'▶'}
document.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>planLine(b.dataset.plan))

