'use strict';
/* Fiyat listesi görseli (1080×1920). L=[[ad,ücret],…] ; uygulama ve müşteri sayfası aynı çizimi kullanır. */
function fiyatCiz(L){const c=document.createElement('canvas'),W=c.width=1080,H=c.height=1920,x=c.getContext('2d'),SE='ui-serif,"New York",Georgia,serif',SA='-apple-system,"SF Pro Text","Segoe UI",sans-serif',para=n=>Math.round(n).toLocaleString('tr-TR')+' TL';
 const z=x.createLinearGradient(0,0,0,H);z.addColorStop(0,'#3a2252');z.addColorStop(1,'#160c1f');x.fillStyle=z;x.fillRect(0,0,W,H);
 const tir=(l,t,w,h,k)=>{const r=w/2,e=w*.62;x.beginPath();x.moveTo(l,t+e);x.bezierCurveTo(l,t+e*.4,l+r*.42,t,l+r,t);x.bezierCurveTo(l+w-r*.42,t,l+w,t+e*.4,l+w,t+e);x.lineTo(l+w,t+h-k);x.quadraticCurveTo(l+w,t+h,l+w-k,t+h);x.lineTo(l+k,t+h);x.quadraticCurveTo(l,t+h,l,t+h-k);x.closePath()};
 const g=x.createLinearGradient(0,200,0,1700);g.addColorStop(0,'#e3cbff');g.addColorStop(1,'#c39af3');tir(90,190,900,1500,90);x.fillStyle=g;x.fill();
 x.save();x.clip();x.globalAlpha=.3;x.fillStyle='#fff';x.beginPath();x.ellipse(245,520,26,105,.32,0,7);x.fill();x.restore();
 const yil=(cx,cy,r)=>{x.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.2:r,a=i*Math.PI/4;x.lineTo(cx+q*Math.sin(a),cy-q*Math.cos(a))}x.closePath();x.fillStyle='#fff0d6';x.fill()};yil(850,300,74);yil(930,395,30);
 x.fillStyle='#2a1440';x.textAlign='center';x.textBaseline='alphabetic';x.font='600 112px '+SE;x.fillText('Fiyat',540,455);x.fillText('Listesi',540,570);
 const n=L.length,ust=665,alt=1625,ar=Math.min(150,(alt-ust)/n),yk=Math.min(48,ar*.42),bas=ust+(alt-ust-ar*n)/2;
 L.forEach(([ad,u],i)=>{const y=bas+ar*i+ar/2;let b=yk;x.textAlign='right';x.font=`700 ${yk}px `+SA;const p=para(u),pw=x.measureText(p).width;x.fillStyle='#2a1440';x.fillText(p,915,y+yk*.35);x.textAlign='left';const en=745-pw-50;x.font=`500 ${b}px `+SA;while(x.measureText(ad).width>en&&b>24)x.font=`500 ${--b}px `+SA;let t=ad;while(x.measureText(t).width>en&&t.length>4)t=t.slice(0,-2).trimEnd()+'…';x.fillText(t,170,y+yk*.35);
  if(i<n-1){x.strokeStyle='rgba(42,20,64,.22)';x.lineWidth=2;x.beginPath();x.moveTo(170,y+ar/2);x.lineTo(915,y+ar/2);x.stroke()}});
 x.textAlign='center';x.fillStyle='#f5eefb';x.font='600 46px '+SE;x.fillText('Özlem Pamuk Nail Art',540,1775);x.fillStyle='#cda9f7';x.font='500 32px '+SA;x.fillText('@ozlempamuknailart',540,1828);return c}
const fiyatMetin=L=>'Fiyat listesi: '+L.map(([a,u])=>a+' '+Math.round(u).toLocaleString('tr-TR')+' TL').join(', ');
