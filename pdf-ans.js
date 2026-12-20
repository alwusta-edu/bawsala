function pdfPages(pg,lk){const enc=new TextEncoder(),parts=[],offs=[];let n=0;const put=p=>{const u=typeof p==='string'?enc.encode(p):p;parts.push(u);n+=u.length;};
 const W=595.32,H=841.92,cs=`q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`,N=pg.length;put('%PDF-1.4\n');
 offs[1]=n;put('1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n');
 offs[2]=n;put(`2 0 obj<</Type/Pages/Kids[${pg.map((_,k)=>(3+k*3)+' 0 R').join(' ')}]/Count ${N}>>endobj\n`);
 pg.forEach((p,k)=>{const a=3+k*3;const an=(lk&&lk.url)?`/Annots[${(lk.r||[]).filter(q=>q.p===k||q.p==='all').map(q=>`<</Type/Annot/Subtype/Link/Rect[${q.x} ${q.y} ${q.x2} ${q.y2}]/Border[0 0 0]/A<</S/URI/URI(${lk.url})>>>>`).join('')}]`:'';offs[a]=n;put(`${a} 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</XObject<</Im0 ${a+1} 0 R>>>>/Contents ${a+2} 0 R${an}>>endobj\n`);
  offs[a+1]=n;put(`${a+1} 0 obj<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.j.length}>>stream\n`);put(p.j);put('\nendstream endobj\n');
  offs[a+2]=n;put(`${a+2} 0 obj<</Length ${cs.length}>>stream\n${cs}\nendstream endobj\n`);});
 const T=3+N*3,xr=n;put(`xref\n0 ${T}\n0000000000 65535 f \n`+offs.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size ${T}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`);
 return new Blob(parts,{type:'application/pdf'});}
window.prtAns2=async function(m,btn){if(!m)return;const lab=btn?btn.textContent:'';if(btn)btn.textContent='⏳ جاري التجهيز…';
 try{const fbx=m.querySelector('.favb');let c=m.cloneNode(true);if(fbx&&fbx.dataset.fid&&window.cardHtml){const h=window.cardHtml(fbx.dataset.fid);if(h){c=document.createElement('div');c.innerHTML=h;}}c.querySelectorAll('.nav,.qs,.rel,a.xl,.mff,.afm,.calc,.fb,.via a,button,.shb,.shx,input,.fb,script,img,.afimg,.ckh,.ckp').forEach(e=>e.remove());c.querySelectorAll('.cki span').forEach(e=>e.insertAdjacentText('afterbegin','☐ '));c.querySelectorAll('.rate>div').forEach(e=>{const b=e.querySelector('b');const t=b?b.textContent:'';if(b)b.remove();const r=e.textContent.trim();e.textContent=(t?t+' : ':'')+r;e.style.display='block';});
 const hold=document.createElement('div');hold.style.cssText='position:fixed;left:-9999px;top:0;width:360px';hold.appendChild(c);document.body.appendChild(hold);
 const fb0=m.querySelector('.favb');const ttl=(c.querySelector('h3')||{}).innerText||(fb0&&fb0.dataset.fn)||'';const h3=c.querySelector('h3');if(h3)h3.remove();
 c.querySelectorAll('li').forEach(li=>li.insertAdjacentText('afterbegin','• '));c.querySelectorAll('.lbl,h4,.via b').forEach(e=>e.insertAdjacentText('afterbegin','§'));c.querySelectorAll('td,th').forEach(t=>t.insertAdjacentText('beforeend',' | '));
 const lines=c.innerText.split('\n').map(t=>t.replace(/\s*\|\s*$/,'').replace(/\s+/g,' ').trim()).filter(Boolean);hold.remove();
 const S=2,PW=595.32*S,PH=841.92*S,M=46*S,MW=PW-2*M,FF='"Geeza Pro","Noto Naskh Arabic",Tahoma,Arial,sans-serif';
 const pages=[];let cv,x,y;const d=new Date(),ds=`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
 const np=()=>{if(cv)pages.push(cv);cv=document.createElement('canvas');cv.width=Math.round(PW);cv.height=Math.round(PH);x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);
  const HB=96*S,g=x.createLinearGradient(0,0,PW,HB);g.addColorStop(0,'#071c2a');g.addColorStop(1,'#14506f');x.fillStyle=g;x.fillRect(0,0,PW,HB);
  x.globalAlpha=.08;x.fillStyle='#fff';x.beginPath();x.arc(PW*0.12,HB*0.2,120*S,0,7);x.fill();x.globalAlpha=1;
  const gl=x.createLinearGradient(0,0,PW,0);gl.addColorStop(0,'#8a6a2a');gl.addColorStop(.5,'#e2c27a');gl.addColorStop(1,'#8a6a2a');x.fillStyle=gl;x.fillRect(0,HB,PW,3.5*S);
  const cx=PW-M-26*S,cy=HB/2,R=24*S;x.save();x.translate(cx-R,cy-R);x.scale(2*R/300,2*R/300);x.translate(-106,-100);const WP=d=>new Path2D(d);const WF='M160 380V236A96 96 0 0 1 352 236V380Z';x.fillStyle='#0a2c40';x.fill(WP(WF));x.fillStyle='#ffffff';x.fill(WP('M168 262V236A88 88 0 0 1 248 148.4V262Z'));x.fillStyle='#e2c27a';x.fill(WP('M264 148.4A88 88 0 0 1 344 236V262H264Z'));x.fillStyle='#1d5272';x.fillRect(168,270,80,102);x.fillStyle='#174761';x.fillRect(264,270,80,102);x.strokeStyle='#d9b46a';x.lineJoin='round';x.lineWidth=14;x.stroke(WP(WF));x.lineWidth=10;x.stroke(WP('M256 142V380M160 266H352'));x.fillStyle='#d9b46a';x.fillRect(134,378,244,20);x.restore();
  x.direction='rtl';x.textAlign='right';const tx=cx-R-14*S;x.font=`800 ${22*S}px ${FF}`;x.fillStyle='#ffffff';const w1=x.measureText('نافذة ').width;x.fillText('نافذة ',tx,cy-2*S);x.fillStyle='#e2c27a';x.fillText('الموارد البشرية',tx-w1,cy-2*S);
  x.fillStyle='rgba(255,255,255,.85)';x.font=`500 ${10.5*S}px ${FF}`;x.fillText('المديرية العامة للتعليم بمحافظة الوسطى',tx,cy+20*S);
  x.textAlign='left';x.direction='ltr';x.fillStyle='rgba(255,255,255,.8)';x.font=`600 ${10*S}px ${FF}`;x.fillText(ds,M,cy+20*S);x.direction='rtl';x.textAlign='right';
  const FB=34*S;x.fillStyle='#0f3a52';x.fillRect(0,PH-FB,PW,FB);x.fillStyle=gl;x.fillRect(0,PH-FB-2*S,PW,2*S);
  x.fillStyle='rgba(255,255,255,.9)';x.font=`500 ${9*S}px ${FF}`;x.fillText('معلومات استرشادية من مساعد ذكي، وليست وثيقة رسمية.',PW-M,PH-FB/2+3*S);x.textAlign='left';x.direction='ltr';x.fillStyle='#e2c27a';x.font=`700 ${9*S}px ${FF}`;x.fillText('alwusta-edu.github.io/bawsala',M,PH-FB/2+3*S);x.direction='rtl';x.textAlign='right';
  y=HB+34*S;};
 const para=(t,sz,wt,col,gap)=>{x.font=`${wt} ${sz*S}px ${FF}`;const ws=t.split(' ');let ln='';const out=[];for(const w of ws){const tt=ln?ln+' '+w:w;if(x.measureText(tt).width>MW&&ln){out.push(ln);ln=w;}else ln=tt;}if(ln)out.push(ln);
  for(const l of out){if(y>PH-60*S){np();x.font=`${wt} ${sz*S}px ${FF}`;}x.fillStyle=col;x.fillText(l,PW-M,y);y+=sz*S*1.75;}y+=(gap||4)*S;};
 const QRB='AfynCAf4J4tAIN1q97l26jDJq7dH2FxdggNk4g/1VVVfwAk57gA25A7Ax4PB3os5pttv1uPp2rmq803Daqzqg/yyWZVTk+9NgGP81ro2zF+W26VXOxNky9UiK8kjEFWaF1OpSI058tFDvYZiPnxuWV/G4t6bwSKsqH85yyWeAGi6Vdpl8Gn9AMoqSOf2+3hXYJVCvjN1fel/K671ojJdL0503gjDaAH/wSBRYQ==',QRN=37;let QRBOX=null;
 np();if(ttl){para(ttl,17,800,'#0f3a52',0);x.fillStyle='#c9a24a';x.fillRect(PW-M-60*S,y-14*S,60*S,2.5*S);y+=8*S;}for(const l of lines){if(l[0]==='§'){y+=6*S;para(l.slice(1).trim(),13,800,'#14506f',2);}else para(l,12,500,'#111',3);}{const bin=atob(QRB);let b='';for(let i=0;i<bin.length;i++)b+=bin.charCodeAt(i).toString(2).padStart(8,'0');b=b.slice(b.length-QRN*QRN);const qs=78*S,bx=qs+24*S;if(y+bx+14*S>PH-60*S)np();y+=8*S;const top=y;
  x.fillStyle='#f3f7fa';x.strokeStyle='#c9a24a';x.lineWidth=1.2*S;x.beginPath();if(x.roundRect)x.roundRect(M,top,MW,bx,10*S);else x.rect(M,top,MW,bx);x.fill();x.stroke();
  const qx=M+12*S,qy=top+12*S,u=qs/QRN;x.fillStyle='#fff';x.fillRect(qx-3*S,qy-3*S,qs+6*S,qs+6*S);x.fillStyle='#0f3a52';for(let r=0;r<QRN;r++)for(let c=0;c<QRN;c++)if(b[r*QRN+c]==='1')x.fillRect(qx+c*u,qy+r*u,u+.6,u+.6);
  x.direction='rtl';x.textAlign='right';x.fillStyle='#0f3a52';x.font=`800 ${14*S}px ${FF}`;x.fillText('للمزيد من الإجابات وآخر التحديثات',PW-M-14*S,top+32*S);
  x.fillStyle='#333';x.font=`500 ${11*S}px ${FF}`;x.fillText('امسح الرمز بكاميرا الجوال، أو اضغط هنا لفتح النافذة',PW-M-14*S,top+54*S);
  x.fillStyle='#8a6a2a';x.font=`700 ${10.5*S}px ${FF}`;x.fillText('نافذة الموارد البشرية · المديرية العامة للتعليم بمحافظة الوسطى',PW-M-14*S,top+76*S);
  QRBOX={p:pages.length,top:top/S,h:bx/S};y=top+bx+6*S;}pages.push(cv);
 const pj=[];for(const p of pages){const bl=await new Promise(r=>p.toBlob(r,'image/jpeg',.88));pj.push({j:new Uint8Array(await bl.arrayBuffer()),w:p.width,h:p.height});}
 const fd0=m.querySelector('.favb');const url='https://alwusta-edu.github.io/bawsala/'+(fd0&&fd0.dataset.fid?'?a='+encodeURIComponent(fd0.dataset.fid):'');const Hp=841.92,lr=[{p:'all',x:0,y:0,x2:595.32,y2:34}];if(QRBOX)lr.push({p:QRBOX.p,x:46,y:Hp-QRBOX.top-QRBOX.h,x2:549,y2:Hp-QRBOX.top});const blob=pdfPages(pj,{url,r:lr}),fn=((ttl||'إجابة النافذة').replace(/[\\/:*?"<>|]/g,'').slice(0,60))+'.pdf';
 let done=false;try{const f=new File([blob],fn,{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:fn});done=true;}}catch(e){if(e&&e.name==='AbortError')done=true;}
 if(!done){const u=URL.createObjectURL(blob);const l=document.createElement('a');l.href=u;l.download=fn;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);}
 if(btn){btn.textContent='✓ تم تجهيز الملف';setTimeout(()=>{btn.textContent=lab;},2500);}}catch(e){if(btn){btn.textContent='تعذّر التجهيز، حاول مرة أخرى';setTimeout(()=>{btn.textContent=lab;},2500);}}}
