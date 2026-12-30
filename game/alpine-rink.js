
'use strict';
const $=id=>document.getElementById(id),ice=$('ice'),g=ice.getContext('2d'),PI=Math.PI,T=2*PI,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),D=Math.hypot;
let seed=2127;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
function grad(c,y,h,...colors){let a=c.createLinearGradient(0,y,0,y+h);colors.forEach((k,i)=>a.addColorStop(i/(colors.length-1),k));return a}
function circle(c,x,y,r,f,s,w=1){c.beginPath();c.arc(x,y,r,0,T);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function line(c,x,y,X,Y,s,w=1){c.strokeStyle=s;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function box(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
function label(c,t,x,y,font,color){c.font=font;c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y)}
function background(){
 let a=$('night'),c=a.getContext('2d'),w=a.width=innerWidth,h=a.height=innerHeight;seed=153
 c.fillStyle=grad(c,0,h,'#051124','#123952','#207389','#0d253e');c.fillRect(0,0,w,h)
 for(let i=0;i<2;i++)for(let x=0;x<w;x+=2){
 let y=h*(.19+i*.075+.06*Math.cos(x/w*6+i)+.026*Math.sin(x/w*14)),r=h*(.12+rnd()*.07),f=i?'112,158,251':'75,255,193';
 c.fillStyle=grad(c,y-r,r*1.9,'rgba('+f+',0)','rgba('+f+',.13)','rgba('+f+',0)');c.fillRect(x,y-r,2,r*1.9)}
 c.save();c.globalCompositeOperation='lighter'
 for(let j=0;j<68;j++){
 let f=j/68;c.beginPath()
 for(let i=0;i<=220;i++){let v=i/220;let y=h*(.193+.06*Math.sin(v*7+.4)+.027*Math.sin(v*16)+.033*Math.cos(27*v+f*.5)-.15*f*(1.4+Math.sin(v*15)))
 c.lineTo(v*w,y)}
 c.lineWidth=h*.004;c.strokeStyle='rgba(35,242,166,'+(.058*(1-f)**2)+')';c.stroke()
 }c.restore()
 for(let i=0;i<16;i++){
 let x=w*rnd(),y=h*rnd()*.32,rad=rnd()*2.6+.5
 line(c,x-rad,y,x+rad,y,'#ebfeffab',.7);line(c,x,y-rad*1.6,x,y+rad*1.6,'#efffffdd',.7)
 }
 for(let i=0;i<w*.29;i++)circle(c,rnd()*w,rnd()*h*.52,.25+rnd()*.86,'#d9ffffa1')
 for(let j=0;j<3;j++){let x=-50;while(x<w+220){
 let b=h*(.63+j*.12),m=130+rnd()*200,p=b-(.14+rnd()*.21)*h;
 c.beginPath();c.moveTo(x-m,b);c.lineTo(x,p);c.lineTo(x+m,b);c.fillStyle=grad(c,p,b-p,['#467590','#234866','#102d48'][j],'#08233a');c.fill()
 c.beginPath();c.moveTo(x,p);c.lineTo(x+m*.42,p+.42*(b-p));c.lineTo(x+m*.09,p+.24*(b-p));c.lineTo(x-13,p+.38*(b-p));c.lineTo(x-5,p+.16*(b-p));c.lineTo(x-m*.36,p+.36*(b-p));c.closePath();c.fillStyle=['#aad4dc80','#78a4bd50','#57809f44'][j];c.fill();x+=m*.84}
 c.fillStyle=grad(c,h*(.58+j*.12),.11*h,'#0b203800','#0b2038');c.fillRect(0,h*(.58+j*.12),w,h)}
 for(let i=0;i<w/6;i++){let x=rnd()*w,b=h*(.88+rnd()*.17),r=h*(rnd()*.19+.05);c.fillStyle='#071a2c';for(let k=0;k<5;k++){let y=b-r+k*r*.15,q=r*(.07+k*.022);c.beginPath();c.moveTo(x,y);c.lineTo(x-q,y+r*.43);c.lineTo(x+q,y+r*.43);c.fill()}}
 c.fillStyle=grad(c,0,h,'#02182918','#06162c14','#051222bc');c.fillRect(0,0,w,h)
}
background();window.addEventListener('resize',background)

const X=220,Y=205,S=719,R=15,H=145,A=132,K=.00078,dt=1/120,colors=['#ee3549','#1677ea']
const frozen=document.createElement('canvas');frozen.width=880;frozen.height=1600;
function drawIceAndHouse(){
 let c=frozen.getContext('2d');c.scale(2,2);c.fillStyle='#0c2943';c.fillRect(0,0,440,800)
 box(c,3,3,434,794,20,grad(c,0,800,'#80bdcf','#305579','#102840'));box(c,8,8,424,784,16,'#153752')
 let f=c.createLinearGradient(12,0,428,0);['#a0c9df','#def4ff','#f0fcff','#dff4fb','#a6cfe0'].forEach((v,i)=>f.addColorStop([0,.08,.52,.92,1][i],v))
 box(c,14,13,412,774,11,f)
 for(let x of [9,431])for(let i=0;i<18;i++){let y=25+i*43;line(c,x,y,x,y+31,i%3==0?'#6dead4':'#aacce6',3)}
 for(let i=0;i<4;i++){let r=[H,104,65,23][i],k=['#1d74be','#eefbff','#ed4156','#fff'][i];circle(c,X,Y,r,k,'#18355670',1.3);circle(c,X,Y,r-3,null,'#ffffff51',1)}
 for(let i=0;i<80;i++){let a=i*T/80;line(c,X+150*Math.cos(a),Y+150*Math.sin(a),X+(i%5?153:159)*Math.cos(a),Y+(i%5?153:159)*Math.sin(a),'#37678f85',i%5?1:2)}
 line(c,14,Y,426,Y,'#19395580',1.4);line(c,X,14,X,784,'#1e527a76',1.3);line(c,14,42,426,42,'#26537b7c',1.4)
 circle(c,X,Y,4,'#144467');line(c,14,410,426,410,'#c74254',6);line(c,14,415,426,415,'#fff9',1)
 for(let x of [59,381])label(c,'HOG  LINE',x,426,'bold 10px Arial','#935165')
 for(let i=0;i<620;i++){let x=18+rnd()*404,y=20+rnd()*760,a=rnd()*.45-.225,l=12+rnd()*78;line(c,x,y,clamp(x+a*l,17,423),Math.min(781,y+l),i%4?'#ffffff39':'#2a719418',rnd()*.9)}
 for(let i=0;i<10500;i++)circle(c,16+rnd()*408,18+rnd()*762,rnd()*.88,i%2?'#ffffff36':'#397fb815')
 for(let side of [-1,1]){
 c.save();c.translate(X+side*177,566);c.rotate(side*PI/2);label(c,'A U R O R A    /    C U R L I N G',0,0,'bold 11px Arial','#2860849c');c.restore()
 for(let i=0;i<22;i++){let x=X+side*196,y=444+13*i;line(c,x,y,x-side*(i%5==0?12:5),y,'#5586a2a5',1.5)}
 box(c,X+side*32-10,S+28,20,9,4,'#304f66')}
 c.save();c.translate(220,544);c.globalAlpha=.13
 for(let i=0;i<6;i++){c.rotate(PI/3);line(c,0,7,0,48,'#137198',4);for(let k of [-1,1])line(c,0,26,15*k,38,'#137198',4)}c.restore()
 label(c,'A U R O R A    •    0 1',X,767,'bold 11px Arial','#386887')
}
drawIceAndHouse()
function stone(c,o,r=R,ghost=false){
 c.save();c.translate(o.x,o.y);c.scale(r/R,r/R);if(ghost)c.globalAlpha=.59
 let col=colors[o.t]
 circle(c,1,4,16,'#10294637');circle(c,0,1,15.2,'#102b42')
 circle(c,0,0,14.6,grad(c,-15,30,'#ecfaff','#788c9e','#425269','#acc1cf'),'#1c3c55',1)
 circle(c,0,-1,12.1,grad(c,-13,24,o.t?'#47caff':'#ff9290',col,o.t?'#073ca8':'#ad0020'),'#132443',.7)
 c.rotate(o.rot||0);circle(c,0,0,8.6,null,'#ffffff59',1)
 box(c,-9,-1,18,5,2.5,'#06142e88');box(c,-9,-3,18,5,2.5,grad(c,-3,5,'#fff','#e6effa','#a1b9c8'))
 circle(c,-6,-.5,1.5,col);c.restore()
}
