'use strict';
function releaseStone(){
 if(phase!=='aim'&&phase!=='bot')return
 beginRecord();drag=null;held=false;phase='fly';active=nextRock(turn,angle,power,spin);rocks.push(active);count[turn]++;trails=trails.map(t=>({...t,life:Math.min(.48,t.life)}))
 fx(275,.14,.055,65);refresh()
}
function tell(t){notice=t;noticeTime=1.15}
function settle(){
 if(!active.out&&active.y>410-R&&!active.hit){active.out=true;tell('未过前卫线 · 本壶移除')}
 recordPath(false,true);rocks=rocks.filter(o=>!o.out);held=false;phase='rest';delay=noticeTime>0?1.15:.68;refresh()
}
function finishEnd(){
 let sc=scoreHouseByClosestStones(rocks);if(sc.n)pts[sc.t]+=sc.n
 historyRows.push([sc.t===0?sc.n:0,sc.t===1?sc.n:0]);ended=true;phase='end';gameOver=historyRows.length>=3&&pts[0]!==pts[1]
 if(challenge>=0){refresh();settlePuzzle(sc);return}
 let next=sc.n?1-sc.t:hammer,txt=sc.n?nameOf(sc.t)+' 本局得 '+sc.n+' 分':'本局平局 · 双方均未得分'
 refresh();fx(460,.28,.055,gameOver?1090:780)
 modal(gameOver?(pts[0]>pts[1]?'红队获胜！':'蓝队获胜'):('第 '+historyRows.length+' 局结束'),
 '<div class="big"><span style="color:var(--red)">'+pts[0]+'</span> : <span style="color:var(--blue)">'+pts[1]+'</span></div><p>'+txt+'<br>'+(gameOver?'比赛结束 · 共 '+historyRows.length+' 局':(historyRows.length>=3?'总分相同，进入加局。':'')+'下局后手：'+nameOf(next))+'</p>',gameOver?'再来一场':'下一局',()=>{if(gameOver)init();else{hammer=next;newEnd()}},false);$('body').insertAdjacentHTML("beforeend",'<button id="recap" class="alt" onclick="startReview()">⟲  '+(english?"Shot replay":"本局回放")+'</button>')
}
function sweeping(){return phase==='fly'&&!turn&&held&&energy>0&&!active.out&&!active.hit&&D(active.u,active.v)>4}
function advanceTurnAndSweep(){
 noticeTime-=dt
 for(let t of trails)t.life-=dt;trails=trails.filter(t=>t.life>0)
 for(let t of sparks){t.life-=dt;t.x+=t.u*dt;t.y+=t.v*dt}sparks=sparks.filter(t=>t.life>0)
 if(phase==='bot'){delay-=dt
 if(!aiPlan&&delay<.8){aiPlan=planComputerDrawOrTakeout();angle=aiPlan.a;power=aiPlan.p;spin=aiPlan.k;refresh()}
 if(delay<=0)releaseStone()}
 else if(phase==='fly'){
 let sw=sweeping()
 if(sw){energy=Math.max(0,energy-dt/1.65);lastScuff-=dt
 if(lastScuff<=0){fx(0,.12,.021,0,true);lastScuff=.11}
 if(!energy){held=false;refresh()}}
 if(!active.out&&D(active.u,active.v)>2)trails.push({x:active.x,y:active.y,t:turn,sw,life:sw?3.5:1.5})
 let moving=stepCurlingPhysics(rocks,sw?active:null,true);recordPath(sw&&!active.hit);if(!moving)settle()
 else if(!turn&&(active.hit||active.out)&&!$('action').disabled)refresh()
 }else if(phase==='rest'&&(delay-=dt)<=0){if(count[0]+count[1]>=8)finishEnd();else{turn=1-turn;startTurn()}}
}

