(() => {
  const canvas = document.getElementById('form-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const N = 240, M = 28, tau = Math.PI * 2;
  const add = (a,b) => a.map((v,i) => v+b[i]);
  const sub = (a,b) => a.map((v,i) => v-b[i]);
  const mul = (a,k) => a.map(v => v*k);
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const unit = a => mul(a, 1 / Math.hypot(...a));
  function center(t) {
    const r = 1.36 + .49 * Math.cos(3*t);
    return [r*Math.cos(2*t), r*Math.sin(2*t), .65*Math.sin(3*t)];
  }
  const mesh = [];
  for (let i=0; i<N; i++) {
    const t = i*tau/N, c = center(t);
    const tangent = unit(sub(center(t+.001), center(t-.001)));
    const u = unit(cross(tangent, [0,0,1])), v = unit(cross(tangent,u));
    const row = [];
    for (let j=0; j<M; j++) {
      const a = j*tau/M;
      const normal = add(mul(u,Math.cos(a)), mul(v,Math.sin(a)));
      row.push({p:add(c,mul(normal,.34)), n:normal});
    }
    mesh.push(row);
  }
  let width=0, height=0, dpr=1, pointerX=0, pointerY=0, rx=.43, ry=-.35;
  function rotate(p, ax, ay, az) {
    let [x,y,z] = p;
    let c=Math.cos(ax), s=Math.sin(ax);
    [y,z]=[y*c-z*s,y*s+z*c];
    c=Math.cos(ay); s=Math.sin(ay);
    [x,z]=[x*c+z*s,-x*s+z*c];
    c=Math.cos(az); s=Math.sin(az);
    return [x*c-y*s,x*s+y*c,z];
  }
  function render(time=0) {
    if (!width || !height) return;
    rx += (.43 + pointerY*.13 + Math.sin(time*.00019)*.07 - rx)*.08;
    ry += (-.35 + pointerX*.13 + Math.sin(time*.00015)*.1 - ry)*.08;
    const scale = Math.min(width,height)*.218;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,width,height);
    const points = mesh.map(row => row.map(({p,n}) => {
      const [a,b,z] = rotate(p,rx,ry,-.36);
      const normal = rotate(n,rx,ry,-.36);
      const perspective = 7/(7-z);
      return {x:width/2+a*scale*perspective, y:height/2+b*scale*perspective,
        z, light:normal[2], shade:Math.max(0,-normal[0]*.46-normal[1]*.58+normal[2]*.67)};
    }));
    const groups = Array.from({length:8},()=>[]);
    function segment(a,b,weight) {
      const light = (a.light+b.light)*.5;
      const depth = (a.z+b.z)*.5;
      const shade = (a.shade+b.shade)*.5;
      const level = Math.max(0,Math.min(7,Math.floor(1.6 + light*1.7 + shade*4.4 + depth*.5 + weight)));
      groups[level].push(a.x,a.y,b.x,b.y);
    }
    for(let i=0;i<N;i++) for(let j=0;j<M;j++) {
      const a=points[i][j];
      segment(a,points[(i+1)%N][j],.35);
      if(i%3===0) segment(a,points[i][(j+1)%M],i%12===0?.55:0);
    }
    const opacity=[.055,.10,.19,.32,.49,.67,.83,.98];
    groups.forEach((segments,k) => {
      ctx.beginPath();
      for(let i=0;i<segments.length;i+=4) {
        ctx.moveTo(segments[i],segments[i+1]);
        ctx.lineTo(segments[i+2],segments[i+3]);
      }
      ctx.strokeStyle='rgba('+(k>5?'90,255,57':'57,255,20')+','+opacity[k]+')';
      ctx.lineWidth=k>5?1.05:.75;
      if(k===7) {
        ctx.shadowColor='#39ff1480';
        ctx.shadowBlur=4;
      }
      ctx.stroke();
      ctx.shadowBlur=0;
    });
  }
  function resize() {
    const rect=canvas.getBoundingClientRect();
    width=rect.width; height=rect.height;
    dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
    render();
  }
  new ResizeObserver(resize).observe(canvas);
  if(matchMedia('(pointer: fine)').matches && !reduced.matches) {
    addEventListener('pointermove', e => {
      pointerX=(e.clientX/innerWidth-.5)*2;
      pointerY=(e.clientY/innerHeight-.5)*2;
    }, {passive:true});
    document.documentElement.addEventListener('pointerleave',()=>{pointerX=0;pointerY=0;});
  }
  let last=0;
  function frame(t) {
    if(t-last>33) {render(t);last=t;}
    requestAnimationFrame(frame);
  }
  resize();
  if(!reduced.matches && matchMedia('(pointer: fine)').matches) requestAnimationFrame(frame);
})();
