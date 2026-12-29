var t=e=>e?.6:2,o=`uniform float t,a,px,top,side,soft,m;uniform sampler2D tA,tB;
uniform vec3 poke; // a finger on the glass: where, and how strongly it pushes the melt around
uniform float kick; // the bass of the preview that's playing, 0 to 1
uniform vec3 W; // what the art melts into: white, or near black at night
float s(float x,float y,float v){return smoothstep(x,y,v);}
float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
vec2 flow(vec2 q,float f){for(float i=1.;i<4.;i++){q.x+=.42/i*sin(i*1.9*q.y+f+i);q.y+=.34/i*cos(i*1.6*q.x-f*.8+i*2.);}return q;}
vec3 art(vec2 v){return mix(textureLod(tA,v,1.7).rgb,textureLod(tB,v,1.7).rgb,m);}
vec3 melt(){
  vec2 q=vec2((p.x-.5)*a,p.y);vec3 c;vec2 raw=q,d=q-vec2((poke.x-.5)*a,poke.y);float r2=dot(d,d);q-=d*poke.z*1.1*exp(-r2*14.);q+=vec2(-d.y,d.x)*poke.z*.9*exp(-r2*9.);
    vec2 z=flow(vec2(q.x*1.15,q.y*.95)+vec2(1.3,.4),t*.1);
    vec2 v=(vec2(z.x*.55+z.y*.2,.5+z.y*.42)-.5)*(1.-.16*kick)+.5;c=art(v);
    float f=z.x*1.1+z.y*.9,r=fract(f),aa=fwidth(f)*1.5;   // folds: soft light up one side, crisp edge on the other
    c*=mix(.72,1.12,s(0.,.9,r));c=mix(c,W,s(.78,.99,r)*.5*(1.-s(1.-min(aa,.5),1.,r)));
    float l=dot(c,vec3(.3,.6,.1));c=clamp(mix(vec3(l),c,1.35),0.,1.);
    float drip=.07*sin(raw.x*7.+z.y*2.)+.035*sin(raw.x*17.+t*.2)+.05*kick;
    float clear=mix(1.-s(top-.01,top+.16,p.y+drip),s(.47,.56,p.x+drip*.35),side);
    vec2 lg=vec2(p.x*a/px,(1.-p.y)/px)-vec2(48.,44.);   // the art also melts away behind the logo
    clear=max(clear,1.-s(38.,150.,length(lg)+drip*220.));c=mix(c,W,max(clear,soft));
    l=dot(c,vec3(.3,.6,.1));c+=(h(gl_FragCoord.xy+floor(t*10.)*.37)-.5)*.06*mix(1.,.15,s(.93,1.,l));
  return clamp(c,0.,1.);}
`;export{t as a,o as b};
