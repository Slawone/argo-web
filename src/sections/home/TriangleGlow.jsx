"use client";
import { useEffect, useRef } from "react";
import styles from "./home.module.css";

const vertex = `attribute vec2 a; void main(){gl_Position=vec4(a,0.,1.);}`;
const fragment = `
precision highp float;
uniform vec2 size, cssSize;
uniform float time;
uniform vec3 weights;
float cross2(vec2 a,vec2 b){return a.x*b.y-a.y*b.x;}
float hash(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 light(vec2 p,vec2 a,vec2 b,vec3 color,float phase,float power){
 vec2 e=b-a; float u=clamp(dot(p-a,e)/dot(e,e),0.,1.);
 float d=length(p-a-e*u);
 float center=.5+.37*sin(time*0.8+phase);
 float hot=.25+.75*exp(-pow((u-center)*3.2,2.));
 float bloom=.62*exp(-d/10.)+.27*exp(-d/38.)+.11*exp(-d/58.);
 return power*hot*(color*bloom+vec3(.48)*exp(-d/1.6));
}
void main(){
 vec2 p=vec2(gl_FragCoord.x/size.x,1.-gl_FragCoord.y/size.y)*cssSize-cssSize*.5;
 vec2 a=vec2(.365,-42.),b=vec2(45.,42.),c=vec2(-45.,42.);
 vec3 col=light(p,a,b,vec3(1.,.075,.15),0.,weights.x)
 +light(p,b,c,vec3(.12,.39,1.),2.1,weights.y)
 +light(p,c,a,vec3(.72,.85,1.),4.2,weights.z);
 float edge=min(min(cross2(b-a,p-a)/length(b-a),cross2(c-b,p-b)/length(c-b)),cross2(a-c,p-c)/length(a-c));
 float inside=smoothstep(-.65,.65,edge);
 float fade=1.-smoothstep(.65,1.,max(abs(p.x)/(cssSize.x*.5),abs(p.y)/(cssSize.y*.5)));
 col=clamp(col,0.,1.); col=pow(col,vec3(.78));
 col*=fade*(1.-inside);
 float alpha=max(max(col.r,col.g),col.b);
 // Dither premultiplied output before the framebuffer quantizes it.
 float noise=(hash(gl_FragCoord.xy)-.5)/255.;
 col=clamp(col+noise*fade*(1.-inside),0.,1.);
 alpha=max(alpha,max(max(col.r,col.g),col.b));
 alpha=max(alpha,inside);
 gl_FragColor=vec4(col,alpha);
}`;

export function TriangleGlow({ triangleRef }) {
 const ref=useRef(null);
 useEffect(()=>{
  const canvas=ref.current;
  const gl=canvas.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false});
  if(!gl) return;
  const compile=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(s));gl.deleteShader(s);return null;}return s;};
  const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);
  if(!vs||!fs){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);return;}
  const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return;}
  gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(program,"a");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const uniforms=Object.fromEntries(["size","cssSize","time","weights"].map(k=>[k,gl.getUniformLocation(program,k)]));
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0,last=0,visible=true,lost=false;const current=[.6,.6,.4];
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;});observer.observe(canvas);
  const draw=(now)=>{
   frame=requestAnimationFrame(draw);if(!visible||document.hidden||lost)return;
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
   const dpr=Math.min(window.devicePixelRatio||1,3),pw=Math.round(w*dpr),ph=Math.round(h*dpr);
   if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
   const t=reduced.matches?0:now/1000;
   const el=triangleRef.current; if(!el)return;
   let target=[.48+.22*Math.sin(t*.55),.55+.22*Math.sin(t*.55+2.1),.36+.18*Math.sin(t*.55+4.2)];
   if(el.dataset.spotlight==="true")target=["red","blue","white"].map((c,i)=>Number(el.style.getPropertyValue(`--glow-${c}`)||[.8,.5,.4][i]));
   else if(el.dataset.glow==="red")target=[1,.12,.18];else if(el.dataset.glow==="blue")target=[.12,1,.18];
   const blend=reduced.matches?1:1-Math.exp(-Math.min(now-last,100)/160);last=now;
   current.forEach((v,i)=>current[i]=v+(target[i]-v)*blend);
   gl.viewport(0,0,pw,ph);gl.uniform2f(uniforms.size,pw,ph);gl.uniform2f(uniforms.cssSize,w,h);gl.uniform1f(uniforms.time,t);gl.uniform3fv(uniforms.weights,current);gl.drawArrays(gl.TRIANGLES,0,3);
   canvas.dataset.ready="true";
  };
  const onLost=e=>{e.preventDefault();lost=true;delete canvas.dataset.ready;};
  canvas.addEventListener("webglcontextlost",onLost);frame=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();canvas.removeEventListener("webglcontextlost",onLost);delete canvas.dataset.ready;gl.deleteBuffer(buffer);gl.deleteProgram(program);};
 },[triangleRef]);
 return <div className={styles.triangleArtwork} aria-hidden="true"><div className={styles.triangleFallback}/><canvas ref={ref} className={styles.triangleCanvas}/></div>;
}
