'use strict';
let audio=null,sound=true
function fx(f,d=.09,vol=.045,end=110,noise=false){
 if(!sound||!audio)return;let n=audio.currentTime,a=audio.createGain(),v
 if(noise){v=audio.createBufferSource();let b=audio.createBuffer(1,Math.ceil(audio.sampleRate*d),audio.sampleRate),p=b.getChannelData(0);for(let i=0;i<p.length;i++)p[i]=Math.random()*2-1;v.buffer=b}
 else{v=audio.createOscillator();v.frequency.setValueAtTime(f,n);v.frequency.exponentialRampToValueAtTime(end,n+d)}
 a.gain.setValueAtTime(vol,n);a.gain.exponentialRampToValueAtTime(.0001,n+d);v.connect(a);a.connect(audio.destination);v.start();v.stop(n+d)
}
function wake(){try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume()}catch{}}
