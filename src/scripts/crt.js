(function(){var host=document.getElementById("crt");if(!host)return;var go=function(){(function(){
var el=document.getElementById("crt"),cv=document.createElement("canvas");
cv.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";el.appendChild(cv);
var gl=cv.getContext("webgl2",{antialias:false});if(!gl)return;
var V="#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",HD="#version 300 es\nprecision highp float;\n";
var FC=HD+`uniform vec2 uGrid;uniform float uT,uA,uF,uL,uD;uniform vec4 uS;uniform sampler2D uP;out vec4 o;
float fl(vec2 uv,float t){uv=(uv-.5)*uF+.5;float f=0.;f+=.7*sin(.5*uv.x+t/5.+uS.x);f+=3.*sin(1.6*uv.y+t/5.+uS.y);f+=sin(10.*(uv.y*sin(t/2.+uS.z)+uv.x*cos(t/5.))+t/2.);float cx=uv.x+.5*sin(t/2.+uS.w),cy=uv.y+.5*cos(t/4.+uS.x*.7);f+=.4*sin(sqrt(100.*cx*cx+100.*cy*cy+1.)+t);f+=.9*sin(sqrt(75.*cx*cx+25.*cy*cy+1.)+t);f-=1.4*sin(sqrt(256.*cx*cx+25.*cy*cy+1.)+t);f+=.3*sin(.5*uv.y+uv.x+sin(t));return f;}
void main(){vec2 c=floor(gl_FragCoord.xy);float s=.5+.499*sin(fl((c+.5)/uGrid,uT)*uA);float l=floor(s*uL)/max(uL-1.,1.);float pr=texelFetch(uP,ivec2(c),0).r;o=vec4(max(l,pr*uD-.004),l,0.,1.);}`;
var FG=HD+`uniform sampler2D uC;uniform vec2 uZ;out vec4 o;void main(){float v=texture(uC,gl_FragCoord.xy/uZ).r;o=vec4(v*v,0.,0.,1.);}`;
var FB=HD+`uniform sampler2D uSrc;uniform vec2 uZ,uDir;uniform float uSg;out vec4 o;void main(){vec2 uv=gl_FragCoord.xy/uZ;float st=max(uSg*.55,.5),tot=0.,sm=0.;for(int i=-7;i<=7;i++){float x=float(i)*st,w=exp(-.5*x*x/(uSg*uSg));sm+=texture(uSrc,uv+uDir*x/uZ).r*w;tot+=w;}o=vec4(sm/tot,0.,0.,1.);}`;
var FD=HD+`uniform sampler2D uC,uG;uniform vec2 uGrid,uRes;uniform float uT,uWarm,uStat,uGain;uniform vec4 uMag;out vec4 o;
const vec3 COL=vec3(.855,.957,.027),BG=vec3(.0706,.0588,.0902);const float LN=220.;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 curve(vec2 uv){vec2 p=(uv-.5)*2.;float cu=1.6455,c=cu/sqrt(max(cu*cu-2.,.001));p=cu*p/sqrt(max(cu*cu-dot(p,p),.001));p/=c;return p*.5+.5;}
float lv(float x,float y){if(x<0.||x>1.||y<0.||y>1.)return 0.;float cx=x*uGrid.x-.5,c0=floor(cx);int r=int(clamp(floor(y*uGrid.y),0.,uGrid.y-1.));float a=texelFetch(uC,ivec2(int(clamp(c0,0.,uGrid.x-1.)),r),0).r,b=texelFetch(uC,ivec2(int(clamp(c0+1.,0.,uGrid.x-1.)),r),0).r;return pow(mix(a,b,smoothstep(.36,.64,cx-c0)),1.25);}
float beam(vec2 uv){float ly=uv.y*LN-.5,r0=floor(ly),f=ly-r0;float a=lv(uv.x,(r0+.5)/LN),b=lv(uv.x,(r0+1.5)/LN);float n=f<.5?a:b;float sa=mix(.16,.34,sqrt(a)),sb=mix(.16,.34,sqrt(b));float lit=a*exp(-.5*f*f/(sa*sa))+b*exp(-.5*(1.-f)*(1.-f)/(sb*sb));return mix(n,lit*1.18,.6);}
vec3 mk(vec2 px){float c=mod(floor(px.x),3.);vec3 m=vec3(.7);if(c<1.)m.r=1.;else if(c<2.)m.g=1.;else m.b=1.;return m/sqrt(.8);}
vec3 phos(vec3 cv){float pk=max(COL.r,max(COL.g,COL.b));vec3 w=1.-COL/pk;return COL*cv*pow(max(cv,vec3(.0001)),.7*w);}
void main(){vec2 fr=gl_FragCoord.xy/uRes;float asp=uRes.x/uRes.y;vec2 uv=curve(fr);
uv.x+=.0006*(h(vec2(floor(uv.y*LN)*.37,floor(uT*24.)))-.5);
vec2 dp=(fr-uMag.xy)*vec2(asp,1.);float fall=exp(-dot(dp,dp)/(uMag.w*uMag.w));vec2 sw=vec2(-dp.y,dp.x)/vec2(asp,1.)*fall*uMag.z*.5;
vec3 L=vec3(beam(uv+sw+vec2(.003,0.)),beam(uv+sw*.6),beam(uv+sw*.2-vec2(.003,0.)));
float gw=texture(uG,uv).r*1.5;
float hum=1.-.048*smoothstep(.2,1.,.5+.5*sin((fr.y-uT*.09)*6.2831853));
float fk=1.+.027*(h(vec2(floor(uT*60.),7.3))-.5);
float gr=h(gl_FragCoord.xy+fract(uT)*173.)-.5;vec2 v=fr-.5;
float vg=mix(1.,smoothstep(0.,1.,clamp(1.-dot(v,v)*2.,0.,1.)),.3);
float gain=hum*fk*vg*uGain*uWarm;float nz=h(floor(gl_FragCoord.xy/1.5)+fract(uT*13.7)*91.);
L=mix(L,vec3(nz*nz*1.15),uStat);L*=gain*(1.+gr*.2);L*=mk(gl_FragCoord.xy);gw*=gain;
vec3 cv=clamp(L,0.,1.);vec3 li=phos(cv)+COL*gw*.5*(1.-cv);vec3 ex=max(L-1.1,0.);li+=(1.-li)*(1.-exp(-ex*.6));li=clamp(li,0.,1.);
o=vec4(BG+li*(1.-BG),1.);}`;
function sh(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x}
function pg(f){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,V));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,"p");gl.linkProgram(p);return{p:p,u:{}}}
function U(q,n){return q.u[n]||(q.u[n]=gl.getUniformLocation(q.p,n))}
function tg(w,h){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR)});[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE)});var f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);return{t:t,f:f,w:w,h:h}}
function dr(T,w,h){gl.bindFramebuffer(gl.FRAMEBUFFER,T?T.f:null);gl.viewport(0,0,w,h);gl.drawArrays(gl.TRIANGLES,0,3)}
function bt(u,t,q,n){gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(U(q,n),u)}
gl.bindVertexArray(gl.createVertexArray());gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
var C=pg(FC),G=pg(FG),B=pg(FB),D=pg(FD),cells,glows,fi=0,W=0,H=0,gh=0,t=0,ck=0,last=0,vis=false,ch=0,fa=-1,fd=true,pt=[.5,.5],mg=[.5,.5,0],mgoal=0,red=matchMedia("(prefers-reduced-motion:reduce)").matches;
function seed(c){var T=6.2831853,f=function(v){return(v-Math.floor(v))*T};return[f(Math.sin(c*12.9898+1.7)*43758.5453),f(Math.sin(c*78.233+4.1)*24634.6345),f(Math.sin(c*37.719+2.9)*17431.7731),f(Math.sin(c*91.113+.3)*31337.1337)]}
function size(){var w=el.clientWidth||1,h=el.clientHeight||1;if(w===W&&h===H)return;W=cv.width=w;H=cv.height=h;var g=Math.max(4,Math.min(300,Math.round(80*.56*h/w)));if(g!==gh){gh=g;cells=[tg(80,g),tg(80,g)]}glows=[tg(Math.max(1,w>>2),Math.max(1,h>>2)),tg(Math.max(1,w>>2),Math.max(1,h>>2))]}
function R(dt){size();var a=cells[fi],b=cells[1-fi],g0=glows[0],g1=glows[1],s=seed(8+ch);
gl.useProgram(C.p);gl.uniform2f(U(C,"uGrid"),80,gh);gl.uniform1f(U(C,"uT"),t);gl.uniform1f(U(C,"uA"),.26/.28);gl.uniform1f(U(C,"uF"),1.6/2.2);gl.uniform1f(U(C,"uL"),4);gl.uniform1f(U(C,"uD"),red?0:Math.pow(.4,dt*60));gl.uniform4f(U(C,"uS"),s[0],s[1],s[2],s[3]);bt(0,a.t,C,"uP");dr(b,80,gh);fi=1-fi;
gl.useProgram(G.p);gl.uniform2f(U(G,"uZ"),g0.w,g0.h);bt(0,b.t,G,"uC");dr(g0,g0.w,g0.h);
gl.useProgram(B.p);gl.uniform2f(U(B,"uZ"),g0.w,g0.h);gl.uniform1f(U(B,"uSg"),Math.max(.6,g0.h/48));gl.uniform2f(U(B,"uDir"),1,0);bt(0,g0.t,B,"uSrc");dr(g1,g1.w,g1.h);gl.uniform2f(U(B,"uDir"),0,1);bt(0,g1.t,B,"uSrc");dr(g0,g0.w,g0.h);
var st=0,gn=1;if(fa>=0){var q=ck-fa;if(!fd&&q>=.22){fd=true;ch++}if(q>=.8)fa=-1;else{st=Math.sin(Math.PI*Math.min(q/.55,1))*.75;gn=1-.3*Math.sin(Math.PI*q/.8)}}
var w=Math.min(1,ck/.6);w=w*w*(3-2*w);
gl.useProgram(D.p);bt(0,b.t,D,"uC");bt(1,g0.t,D,"uG");gl.uniform2f(U(D,"uGrid"),80,gh);gl.uniform2f(U(D,"uRes"),W,H);gl.uniform1f(U(D,"uT"),red?0:ck);gl.uniform1f(U(D,"uWarm"),w);gl.uniform1f(U(D,"uStat"),st);gl.uniform1f(U(D,"uGain"),gn);gl.uniform4f(U(D,"uMag"),mg[0],1-mg[1],mg[2]*.5,.24);dr(null,W,H)}
function tick(n){requestAnimationFrame(tick);if(!vis||document.hidden){last=n;return}if(last&&n-last<32)return;var dt=last?Math.min((n-last)/1e3,.1):1/60;last=n;ck+=dt;if(!red)t+=dt*.35;var k=1-Math.exp(-dt/.09);mg[0]+=(pt[0]-mg[0])*k;mg[1]+=(pt[1]-mg[1])*k;mg[2]+=((red?0:mgoal)-mg[2])*(1-Math.exp(-dt/.18));R(dt)}
function loc(e){var r=el.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,in:e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom}}
addEventListener("pointermove",function(e){var l=loc(e);if(l.in)pt=[l.x,l.y];mgoal=l.in?1:0},{passive:true});
addEventListener("pointerdown",function(e){if(e.button||(e.target.closest&&e.target.closest("a,button")))return;if(loc(e).in&&fa<0){fa=ck;fd=false}});
new IntersectionObserver(function(e){vis=e.some(function(x){return x.isIntersecting})}).observe(el);
requestAnimationFrame(tick);
})();
};
if(!("IntersectionObserver" in window)){go();return}var io=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting})){io.disconnect();go()}},{rootMargin:"600px 0px"});io.observe(host)})();
