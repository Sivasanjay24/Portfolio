// Ray-marches a rippling sphere. r: canvas size, m: orb centre, t: seconds, l: 1 in the light theme
export const FRAGMENT = `precision highp float;uniform vec2 r,m;uniform float t,l;
float f(vec3 p){float w=sin(p.x*3.1+t*.5+1.7*sin(p.y*2.3+t*.3))*sin(p.y*2.7-t*.4+1.3*sin(p.z*2.9))*sin(p.z*3.3+t*.35+p.x);return length(p)-1.-.15*w-.035*sin(p.x*6.+t*.6)*sin(p.y*7.)*sin(p.z*6.);}
void main(){vec2 u=(gl_FragCoord.xy-m)/r.y*2.6;vec3 o=vec3(u,3.),d=vec3(0,0,-1),p;float z=1.7,h=1.,n=9.;
for(int i=0;i<44;i++){p=o+d*z;h=f(p);n=min(n,h);if(h<.002||z>4.2)break;z+=h*.7;}
float a=1.-smoothstep(.002,.02,n);if(a<=0.){gl_FragColor=vec4(0);return;}
vec2 e=vec2(.004,0);vec3 N=normalize(vec3(f(p+e.xyy)-f(p-e.xyy),f(p+e.yxy)-f(p-e.yxy),f(p+e.yyx)-f(p-e.yyx)));
vec3 L=normalize(vec3(.5,.75,.6)),K=normalize(vec3(.95,-.1,.35));float s=pow(max(dot(reflect(d,N),L),0.),22.),k=pow(max(dot(reflect(d,N),K),0.),30.),q=max(dot(N,L),0.),g=pow(1.-max(N.z,0.),3.);
vec3 c=mix(vec3(.012,.014,.02)+q*.025+s*.5+k*.3+g*vec3(0.,.05,.06),vec3(.70,.72,.75)+q*.2+s*.35-g*.12,l);gl_FragColor=vec4(c*a,a);}`

export const VERTEX = `attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}`
