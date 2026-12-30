'use strict';
let rocks=[],pts,historyRows,hammer,turn,count,phase,spin=0,angle,power,active,held,drag,energy,trails=[],sparks=[],lastScuff=0,delay,aiPlan,notice='',noticeTime=0,ended,confirmFn,gameOver
let nameOf=t=>t?'蓝队':'红队',dist=o=>D(o.x-X,o.y-Y)
function scoreHouseByClosestStones(list){
 let a=list.filter(o=>!o.out&&dist(o)<=H+R).sort((a,b)=>dist(a)-dist(b))
 if(!a.length)return {n:0,t:-1,win:[]}
 let t=a[0].t,near=a.find(o=>o.t!==t),win=a.filter(o=>o.t===t&&(!near||dist(o)<dist(near)-.001))
 return {n:win.length,t:win.length?t:-1,win}
}
function init(){challenge=-1;matchSave=null;recent=[];lastKey="";$("watch").disabled=true;pts=[0,0];historyRows=[];hammer=1;gameOver=false;newEnd()}
function newEnd(){count=[0,0];rocks=[];trails=[];sparks=[];turn=1-hammer;ended=false;startTurn()}
function startTurn(){
 lastKey="";active=null;energy=1;held=false;drag=null;spin=0;angle=0;power=492;phase=turn?'bot':'aim';delay=.96;aiPlan=null;noticeTime=0;refresh()
}
function nextRock(t,a,p,k){
 let v=Math.sqrt(2*A*p);return {weight:p,x:X,y:S,u:Math.sin(a)*v,v:-Math.cos(a)*v,t,k,rot:k*.25,out:false,hit:false}
}
function rotate(o,a){let u=o.u,v=o.v;o.u=Math.cos(a)*u-Math.sin(a)*v;o.v=Math.sin(a)*u+Math.cos(a)*v}
function stepCurlingPhysics(list,swept,real){
 let any=false
 for(let o of list){
 if(o.out)continue
 let v=D(o.u,o.v);if(v<=.001){o.u=o.v=0;continue}
 let br=o===swept, nv=Math.max(0,v-A*(br?.72:1)*dt),l=(nv+v)*.5*dt,bend=o.k*K*l*(br?.12:1)*(.38+1.24*clamp(1-v*v/(2*A*o.weight),0,1))
 rotate(o,bend/2);o.x+=o.u*l/v;o.y+=o.v*l/v;rotate(o,bend/2)
 o.u*=nv/v;o.v*=nv/v;o.rot+=o.k*l*.012
 if(o.x<14+R||o.x>426-R||o.y<42-R||o.y>787-R){
 o.out=true;if(real){fx(140,.11,.055);if(o===active)tell('出界 · 本壶移除')}}
 else if(nv>0)any=true
 }
 for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
 let a=list[i],b=list[j];if(a.out||b.out)continue
 let x=b.x-a.x,y=b.y-a.y,z=x*x+y*y;if(z>=4*R*R)continue
 let d=Math.sqrt(z)||.0001,nx=x/d,ny=y/d,fix=(2*R-d+.002)*.5
 a.x-=fix*nx;a.y-=fix*ny;b.x+=fix*nx;b.y+=fix*ny
 let w=(a.u-b.u)*nx+(a.v-b.v)*ny;if(w<=0)continue
 let impulse=.966*w;a.u-=impulse*nx;a.v-=impulse*ny;b.u+=impulse*nx;b.v+=impulse*ny
 a.hit=b.hit=true;a.k*=.22;b.k*=.22;any=true
 if(real&&w>14){recording.impacts.push({frame:recording.frames.length,x:a.x+nx*R,y:a.y+ny*R});fx(1120,.085,Math.min(.09,w/3000),245);fx(250,.12,.04,74)
 for(let l=0;l<11;l++){let q=rnd()*T;sparks.push({x:a.x+nx*R,y:a.y+ny*R,u:Math.cos(q)*(30+rnd()*75),v:Math.sin(q)*(30+rnd()*75),life:.32})}}
 }
 return any
}
function projectCurl(a,p,k,l){
 let h=l*k*K*(.19+.206667*l/p),m=h?l*Math.sin(h)/h:l
 return {x:X+Math.sin(a+h)*m,y:S-Math.cos(a+h)*m}
}
