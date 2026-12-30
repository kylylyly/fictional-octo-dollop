'use strict';
function renderRinkAndBrushTrail(t){
 let c=g;c.setTransform(1,0,0,1,0,0);c.drawImage(frozen,0,0);c.scale(2,2)
 let aim=phase==='aim',target=aim||phase==='bot'&&aiPlan
 if(target){

 let prediction=forecast(),m=prediction.end,collision=prediction.impact>=0,col=turn?'#064ea5':'#072e54'
 route(c,prediction.path,'#fff9',6,[10,8]);route(c,prediction.path,col,3.4,[10,8])
 if(aim){showShotEstimate(prediction.score);markChallengeTarget(c)
 let k=prediction.kind,style=english?k:k+' · '+calls[k]
 if($('shot').textContent!==style)$('shot').textContent=style
 if(collision)drawImpactArrows(c,prediction)
 circle(c,m.x,m.y,21+Math.sin(t*4)*2,'#ffffff63',col,1.6);stone(c,{...m,t:turn,rot:-.6},R,true)
 if(collision){for(let i=0;i<8;i++)line(c,m.x+23*Math.cos(i*PI/4),m.y+23*Math.sin(i*PI/4),m.x+29*Math.cos(i*PI/4),m.y+29*Math.sin(i*PI/4),'#173348',2)}
 if(!drag&&count[0]===0&&historyRows.length===0){
 let y=596+Math.sin(t*3)*3;box(c,145,y,150,32,16,'#092d49ed');label(c,zh('拖动瞄准 · 松手投壶','Drag to aim · Release'),X,y+16,'bold 14px sans-serif','#e6ffff')}
 if(drag){let v=Math.round(power/7.2)+'%';box(c,177,625,86,32,16,'#102f48');label(c,v,X,641,'bold 19px Arial','#79ffdb')}
 }
 circle(c,X,S,25+Math.cos(t*4)*2,'#ffffff80',colors[turn],1.5);stone(c,{x:X,y:S,t:turn,rot:spin*.65})
 }
 
 if(phase==='fly'&&!turn&&recording.swept>0&&!active.hit){
   route(c,recording.path,'#fff9',6,[6,7]);route(c,recording.path,'#bc5b08',4,[6,7])
   let end=recording.path.at(-1)
   if(end)circle(c,end.x,end.y,11,null,'#be6311',2.5)
 }
 for(let i=1;i<trails.length;i++){
 let s=trails[i],a=trails[i-1];if(D(s.x-a.x,s.y-a.y)>12)continue
 c.globalAlpha=Math.min(.7,s.life*.58)
 if(s.sw){line(c,a.x,a.y,s.x,s.y,'#009bc2',44);for(let k=-2;k<=2;k++)line(c,a.x+k*8,a.y,s.x+k*8,s.y,'#fffe',3.2)
 if(i%3===0)line(c,s.x-21,s.y-5,s.x+21,s.y+4,'#fff',2.2)}
 else{line(c,a.x,a.y,s.x,s.y,s.t?'#3d94e34a':'#ffa69362',19);line(c,a.x,a.y,s.x,s.y,'#fff',3)}
 c.globalAlpha=1
 }
 let winners=scoreHouseByClosestStones(rocks.filter(o=>o!==active||phase!=='fly')).win
 for(let o of rocks)if(!o.out){
 if(winners.includes(o)){circle(c,o.x,o.y,18.5,null,'#193342',3.2);circle(c,o.x,o.y,18.5,null,'#ffdc62',2)}
 stone(c,o)}
 for(let s of sparks)circle(c,s.x,s.y,s.life*7,'white')
 
 if(phase==='fly'&&!turn){
   let brush=sweeping(),x=recording.swept.toFixed(1)
   let info=zh('已刷冰 ','Swept  ')+x+' s'
   const gain=(recording.bonus/(R*2)).toFixed(1)
   info+='  <span class="gain">+'+gain+zh(' 壶径',' Ø')+'</span>'
   if($('telemetry').dataset.value!==info){
    $('telemetry').dataset.value=info
    $('telemetry').innerHTML=info+'<div><i style="background:#ffc470"></i>'+zh('未扫冰路线','Unswept line')+'</div><div><i style="background:#46defc"></i>'+zh('实际刷痕','Brush track')+'</div>'
   }
   if(!active.hit&&!active.out){
     $('title').textContent=brush?zh('扫冰中','Sweeping!'):zh('控制滑行','In motion')
     $('shot').textContent=zh('出手力度 ','Weight ')+Math.round(recording.power/7.2)+'%  '+(spin===0?'↑':spin>0?'↷':'↶')
   }
 }
 if(sweeping()){
 let speed=D(active.u,active.v),left=speed*speed/(2*A),a=Math.atan2(active.u,-active.v)
 for(let l=15;l<left;l+=13){
 let h=active.k*l*K*(.81-.413333*speed*speed/(2*A*active.weight)),len=h?l*Math.sin(h)/h:l,px=active.x+len*Math.sin(a+h),py=active.y-len*Math.cos(a+h)
 if(py>25&&px>20&&px<420)circle(c,px,py,2.6,'#082d4e','#fff',.9)}
 box(c,141,654,158,34,17,'#073449');label(c,zh('SWEEP  /  扫冰中','SWEEPING'),220,671,'bold 16px sans-serif','#7efce2')
 c.save();c.translate(active.x+Math.sin(t*38)*17,active.y-28);c.rotate(.21*Math.sin(t*38))
 for(let i=0;i<16;i++){let q=(i*1.618+t*4)%1;circle(c,(i%2?1:-1)*(17+q*17),5+q*21*Math.sin(i),2.4*(1-q),'#fff','#6ee5ff',.7)}
 line(c,0,0,43,-57,'#113753',8);line(c,0,0,43,-57,'#ffaf36',3)
 box(c,-21,-6,42,13,4,'#102c44');box(c,-18,-4,36,8,3,'#ffbe44')
 for(let k=-15;k<=15;k+=4)line(c,k,4,k,9,'white',2)
 c.restore()
 }
 for(let side of [-1,1])for(let i=0;i<4;i++){
 let x=X+side*(107+i*25)
 if(i<4-count[side===1?1:0])stone(c,{x,y:747,t:side===1?1:0,rot:-.5},10)
 else circle(c,x,747,8,null,'#6795ab75',1.5)}
 if(noticeTime>0){box(c,108,479,224,38,18,'#072940ee');label(c,english?(notice.startsWith('出')?'Out of play':'Short of hog line'):notice,X,498,'bold 17px sans-serif','white')}
 if(phase==='fly'&&!turn){box(c,143,760,154,14,6,'#184360');if(energy>.02)box(c,146,764,148*energy,6,3,'#64ffdb');meter()}
}
let prev=0,remain=0
function frame(ms){
 let delta=Math.min(.07,(ms-prev)/1000);prev=ms
 if(replayShot){reviewFrame(delta);requestAnimationFrame(frame);return}
 if($('overlay').hidden){remain+=delta;while(remain>=dt){advanceTurnAndSweep();remain-=dt}}
 renderRinkAndBrushTrail(ms/1000);requestAnimationFrame(frame)
}
