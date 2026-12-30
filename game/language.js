'use strict';
let english=false
function zh(c,e){return english?e:c}
const team=t=>zh(nameOf(t),t?'Blue':'Red')
const calls={GUARD:'守卫',FREEZE:'贴靠',TAKEOUT:'击打',RAISE:'推壶',DRAW:'进营',OUT:'出界路线',SHORT:'力度不足'}
function localize(){
 document.documentElement.lang=zh('zh-CN','en')
 $('lang').textContent=zh('EN','中')
 const set=(selector,cn,en)=>{document.querySelector(selector).textContent=zh(cn,en)}
 set('.brand strong','极光冰壶','AURORA')
 set('.brand small','AURORA CURLING','CURLING CLUB')
 set('.badge','人机对战','VS AI')
 set('.scorecard .sub','总比分','MATCH')
 set('.red b','你','You');set('.blue b','电脑','CPU')
 set('.history h3','局分记录','Linescore');set('.history .line .sub','每方 4 壶','4 per side')
 set('.history hr+.sub','本局暂计','In the house')
 set('.controls .line.desktop b','旋转方向','Handle')
 set('.controls .line.desktop .sub','弧线','Spin')
 ;['Left','Straight','Right'].forEach((e,i)=>document.querySelectorAll('[data-spin]')[i].lastChild.textContent=zh(['左旋','直线','右旋'][i],e))
 ;['Guard','Draw','Hit'].forEach((e,i)=>document.querySelectorAll('[data-plan]')[i].textContent=zh(['守卫','进营','击打'][i],e))
 $('replayTitle').textContent=zh('鹰眼回放','HOUSE REPLAY')
 $('no').textContent=zh('继续比赛','Resume')
 document.querySelector('.key').innerHTML=zh('方向键瞄准 · Q W E 旋转<br>回车投壶 · 空格扫冰','Arrows aim · Q W E spin<br>Enter delivers · Space sweeps')
 for(let [id,cn,en] of [['help','玩法说明','How to play'],['restart','重新开始','Restart'],['sound','音效','Sound'],['watch','回看最近投壶','Shot replay']]){$(id).title=zh(cn,en);$(id).setAttribute('aria-label',zh(cn,en))}
 refresh()
}
function updateStrategy(){
 const aim=phase==='aim',fly=phase==='fly',sc=scoreHouseByClosestStones(rocks),n=historyRows.length+(ended?0:1),last=hammer===turn&&(count[turn]+(aim||phase==='bot'?1:0))===4
 $('plans').hidden=!aim;$('telemetry').hidden=!(fly&&!turn)
 $('plans').querySelector('[data-plan="takeout"]').disabled=!rocks.some(o=>o.t===1)
 $('tactic').textContent=ended?zh('金边壶为本局得分壶。','Gold rings mark points.'):last?zh('最后一壶！后手决定局分。','Last stone. No reply after this.'):sc.t===0?zh('试试在圆心前方架设守卫壶。','Cover your lead with a guard.'):sc.t===1?zh('绕过守卫，或击走最近的蓝壶。','Curl around cover or hit the blue.'):zh('前置守卫，留出弧线进营的角度。','Guard early. Keep a draw lane open.')
 if(english){
 $('hammer').textContent=team(hammer)
 $('live').textContent=sc.n?team(sc.t)+'  +'+sc.n:'No points yet'
 document.querySelectorAll('.rows>div:first-child').forEach((e,i)=>e.textContent=['End','Red','Blue'][i])
 $('turn').textContent=ended?'END COMPLETE':(last?'HAMMER':turn?'BLUE':'RED')+'  /  STONE '+(count[turn]+(aim||phase==='bot'?1:0))+' OF 4'
 $('title').textContent=ended?'End result':aim?'Your delivery':phase==='bot'?'CPU lining up':fly?(turn?'Blue in motion':active.hit?'Contact!':active.out?'Out of play':'Stone in motion'):'Settling'
 $('hint').textContent=aim?'Drag to aim and set weight. Release to throw.':fly&&!turn?'Sweep for extra carry and a straighter line.':'Only the closest team scores.'
 $('action').textContent=aim?'Deliver stone':fly&&!turn?(energy<=0?'Empty':active.hit||active.out?'Sweep over':'Hold to sweep'):turn?'CPU turn':'Settling'
 $('shot').textContent=aim?'':ended?'END':phase==='rest'?'REST':turn?'BLUE':active.hit?'CONTACT':'SWEEP'
 }
}
function translateDialog(){
 if(!english)return
 if(phase==='end'){
 let s=historyRows.at(-1),winner=s[1]>0?1:0
 $('mt').textContent=gameOver?(pts[0]>pts[1]?'You win!':'Blue wins'):'End '+historyRows.length+' complete'
 $('body').querySelector('p').innerHTML=(s[0]+s[1]?team(winner)+' scores '+s[winner]:'Blank end')+'<br>'+(gameOver?'Full time · '+historyRows.length+' ends':'Next hammer · '+team(s[0]+s[1]?1-winner:hammer))
 $('yes').textContent=gameOver?'Play again':'Next end'
 }else if($('no').hidden){
 $('mt').textContent='How to play'
 $('body').innerHTML='<p><b>01 · Aim</b><br>You are red. Drag from the hack or click a target on the sheet. Q/W/E set spin, arrows adjust the shot and Enter delivers. Try a guard, a draw or a hit.</p><p><b>02 · Sweep</b><br>Hold Space or press the ice to reduce curl and friction. The orange line shows the unswept route. The +Ø readout estimates extra travel in stone diameters before a hit. Contact ends sweeping.</p><p><b>03 · Score</b><br>Four stones each. Only stones touching the house and closer than the nearest opponent score. Gold rings show points. Short stones that miss everything are removed.</p><p><b>04 · Hammer</b><br>The hammer throws last. The scoring side starts the next end. A blank retains hammer. Play three ends, then extra ends until the tie breaks. Use replay to study shots.</p>'
 $('yes').textContent='Got it'
 }else{$('mt').textContent='Restart match?';$('body').innerHTML='<p>The score and current match will reset.</p>';$('yes').textContent='Restart'}
}
$('lang').onclick=()=>{english=!english;localize()}

