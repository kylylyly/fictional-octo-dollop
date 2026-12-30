'use strict';
function planComputerDrawOrTakeout(){
 let best=-1e5,plan
 function tryShot(x,y,k,extra=0){
 let d=D(x-X,S-y),p=clamp(d+extra,125,720),a=Math.atan2(x-X,S-y)-k*K*d*(.19+.206667*d/p)
 let list=rocks.map(o=>({...o})),shot=nextRock(1,a,p,k);list.push(shot)
 for(let i=0;i<570;i++)if(!stepCurlingPhysics(list,null,false))break
 if(shot.y>410-R&&!shot.hit)shot.out=true
 let sc=scoreHouseByClosestStones(list),val=(sc.t===1?1:-1)*sc.n*155
 for(let o of list)if(!o.out)val+=(o.t===1?1:-1)*Math.max(0,155-dist(o))*.45
 if(count[1]===2&&sc.t===1&&!shot.out&&shot.y>Y+H+R&&Math.abs(shot.x-X)<34)val+=35
 if(count[1]===3&&hammer===1&&pts[1]+sc.n>pts[0]&&sc.t===1)val+=25
 val+=Math.random()*10
 if(val>best){best=val;plan={a,p,k}}
 }
 // Protect a scoring stone on the penultimate delivery if the opponent still has a shot.
 const before=scoreHouseByClosestStones(rocks)
 for(let k of [-1,0,1]){
 if(count[1]===2&&before.t===1&&count[0]<4)tryShot((before.win[0].x+X)*.5,381,k)
 tryShot(X,Y,k)
 for(let j=0;j<10;j++){let r=25+Math.random()*80,q=Math.random()*T;tryShot(X+r*Math.sin(q),Y+r*Math.cos(q),k)}
 for(let o of rocks)if(!o.t&&dist(o)<175)tryShot(o.x,o.y,k,180)
 }
 let miss=count[1]===3?1.35:1.85
 plan.a+=(Math.random()-.5)*.058*miss;plan.p+=(Math.random()-.5)*33*miss
 return plan
}
