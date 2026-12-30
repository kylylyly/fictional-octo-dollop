'use strict';
function meter(){
 let sw=phase==='fly'&&!turn,n=sw?energy:power/720
 $('power').textContent=Math.round(100*n)+'%';$('fill').style.width=100*n+'%'
 document.querySelector('.powerline b').textContent=sw?zh('扫冰能量','Sweep energy'):zh('投壶力度','Weight')
}
function refresh(){
 let aim=phase==='aim',fly=phase==='fly',sw=fly&&!turn,sc=scoreHouseByClosestStones(rocks),num=historyRows.length+(ended?0:1)
 $('shot').textContent=aim?'':sw?(active.hit?'CONTACT · 碰撞':'SWEEP · 扫冰'):ended?'END · 结算':phase==='rest'?'STOP · 落定':turn?'BLUE · 电脑回合':''
 $('end').innerHTML=num+'<small> / '+Math.max(3,num)+'</small>'
 $('r').textContent=pts[0];$('b').textContent=pts[1];$('hammer').className=hammer?'blue':'red';$('hammer').textContent=(hammer?'蓝':'红')+'队后手'
 for(let i of [0,1])$(i?'blue':'red').innerHTML=Array.from({length:4},(_,j)=>'<i class="'+(j<4-count[i]?'on':'')+'"></i>').join('')
 $('live').textContent=sc.n?nameOf(sc.t)+' 领先 · '+sc.n+' 分':'暂无得分'
 $('log').innerHTML=['局数','红队','蓝队'].map((l,j)=>'<div class="rows"><div style="color:'+['#a1bbcf','#ff8187','#6ab7ff'][j]+'">'+l+'</div>'+Array.from({length:3},(_,q)=>{let i=q+Math.max(0,num-3);return '<div>'+(j===0?i+1:historyRows[i]?historyRows[i][j-1]:'–')+'</div>'}).join('')+'</div>').join('')
 $('turn').textContent=ended?'本局已结束':nameOf(turn)+' · 第 '+(count[turn]+(aim||phase==='bot'?1:0))+' / 4 壶'
 $('turn').style.color=turn?'#83c5ff':'#ff9093'
 $('title').textContent=ended?'本局结果':aim?'轮到你投壶':phase==='bot'?'电脑正在瞄准':fly?(turn?'蓝壶滑行中':active.hit?'击中冰壶！':active.out?'冰壶出界':'控制滑行'):'落点确认'
 $('hint').textContent=aim?'拖动冰壶或虚线终点，松手投出。越往上拖，力度越大。':sw?'按住扫冰，冰壶滑得更远、弧线更小。':'只有更靠近圆心的一方得分。'
 $('action').disabled=!(aim||sw&&energy>0&&!active.hit&&!active.out)
 $('action').textContent=aim?'投出红壶':sw?(energy<=0?'能量耗尽':active.hit||active.out?'扫冰结束':'按住扫冰'):turn?'电脑回合':'等待落定'
 for(let b of document.querySelectorAll('[data-spin]')){b.disabled=!aim;b.classList.toggle('sel',+b.dataset.spin===spin);b.setAttribute('aria-pressed',+b.dataset.spin===spin)}
 updateStrategy();meter();showClutchUI()
}

