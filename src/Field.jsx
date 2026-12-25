import React,{useEffect,useRef} from 'react';
export const modes=[
 {id:'vision',name:'Computer vision',tag:'LANDMARKS',hex:'#bdff95',desc:'Spatial hand landmarks and motion sequences'},
 {id:'systems',name:'Systems',tag:'TOPOLOGY',hex:'#83dffc',desc:'Connected services and graph relationships'},
 {id:'data',name:'Data science',tag:'FEATURES',hex:'#cbb2ff',desc:'Data clustering and model exploration'}
];
// A deterministic 3-dimensional data sculpture, not live analytics.
function points(mode){
  let p=[];
  for(let i=0;i<76;i++){
    let phi=Math.acos(1-2*(i+.5)/76),theta=i*Math.PI*(3-Math.sqrt(5));
    let x=Math.sin(phi)*Math.cos(theta),y=Math.cos(phi),z=Math.sin(phi)*Math.sin(theta);
    if(mode==='vision'){y*=1.15;x*=.83;}
    if(mode==='systems'){let group=i%4;x=x*.4+(group%2?-.7:.7);y=y*.4+(group<2?-.65:.65);z*=.7;}
    if(mode==='data'){const g=i%3,ang=g*2*Math.PI/3;x=x*.47+Math.cos(ang)*.55;z=z*.47+Math.sin(ang)*.55;y*=.72;}
    p.push({x,y,z});
  }
  return p;
}
export default function Field({mode='vision',paused=false}){
 const ref=useRef(null);
 useEffect(()=>{
   let c=ref.current,ctx=c?.getContext('2d');if(!c||!ctx)return;
   const color=modes.find(m=>m.id===mode)?.hex||modes[0].hex,vertices=points(mode),edges=[];
   for(let i=0;i<vertices.length;i++)for(let j=i+1;j<vertices.length;j++){let a=vertices[i],b=vertices[j];if(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.56)edges.push([i,j]);}
   let frame=0,t=0,visible=true,w=0,h=0,px=0,py=0,tx=0,ty=0,reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   const resize=()=>{let rect=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=rect.width;h=rect.height;c.width=Math.round(w*d);c.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);draw();};
   function draw(){
     let scale=Math.min(w,h)*.35,cx=w*.5,cy=h*.51,rot=t*.28+px*.7,rx=.34+py*.45;
     ctx.clearRect(0,0,w,h);
     const projected=vertices.map(({x,y,z})=>{let xx=x*Math.cos(rot)-z*Math.sin(rot),zz=x*Math.sin(rot)+z*Math.cos(rot),yy=y*Math.cos(rx)-zz*Math.sin(rx),zz2=y*Math.sin(rx)+zz*Math.cos(rx),s=3/(3.5+zz2);return {x:cx+xx*scale*s,y:cy+yy*scale*s,z:zz2,s}});
     ctx.lineWidth=.75;
     for(const [i,j] of edges){let a=projected[i],b=projected[j];ctx.globalAlpha=.12+(1-(a.z+b.z+2)/4)*.37;ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
     for(const p of projected){ctx.globalAlpha=.35+(1-(p.z+1)/2)*.55;ctx.fillStyle=color;ctx.beginPath();ctx.arc(p.x,p.y,Math.max(1.2,2.8*p.s),0,Math.PI*2);ctx.fill();}
     ctx.globalAlpha=1;
     for(let i=0;i<5;i++){const pair=edges[(i*17+Math.floor(t/3))%edges.length];if(!pair)continue;let [a,b]=pair.map(k=>projected[k]),u=(t*.35+i*.21)%1;ctx.fillStyle=color;ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u,2,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;
   }
   const loop=()=>{if(visible){t+=.016;px+=(tx-px)*.035;py+=(ty-py)*.035;draw();}frame=requestAnimationFrame(loop)};
   const mouse=e=>{let b=c.getBoundingClientRect();tx=(e.clientX-b.left)/b.width-.5;ty=(e.clientY-b.top)/b.height-.5};
   const leave=()=>{tx=0;ty=0};
   let observer=new ResizeObserver(resize);observer.observe(c);
   const intersection=new IntersectionObserver(([e])=>visible=e.isIntersecting,{threshold:0});intersection.observe(c);
   c.addEventListener('pointermove',mouse);c.addEventListener('pointerleave',leave);
   resize();if(!paused&&!reduced)frame=requestAnimationFrame(loop);
   return()=>{cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();c.removeEventListener('pointermove',mouse);c.removeEventListener('pointerleave',leave)};
 },[mode,paused]);
 return <canvas ref={ref} className="field-canvas" aria-hidden="true"/>;
}
