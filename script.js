import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const el = id => document.getElementById(id);
const stage = el('stage'), status = el('status');
const material = new T.MeshStandardMaterial({color:0xdadada, metalness:.68, roughness:.32});

function readSTL(data) {
  const view=new DataView(data);
  const binary=data.byteLength>=84 && 84+50*view.getUint32(80,true)===data.byteLength;
  if(!binary && !/^\s*solid\b/i.test(new TextDecoder().decode(data.slice(0,100)))) throw Error();
  const geometry=new STLLoader().parse(data);
  const pos=geometry.attributes.position;
  if(!pos.count || pos.count%3 || !pos.array.every(Number.isFinite)) throw Error();
  geometry.computeBoundingSphere();
  const radius=geometry.boundingSphere.radius;
  if(!Number.isFinite(radius) || radius<=0) throw Error();
  geometry.center();
  geometry.scale(1/radius,1/radius,1/radius);
  geometry.computeVertexNormals();
  geometry.rotateX(-Math.PI/2);
  return new T.Mesh(geometry,material);
}

async function start(){
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.toneMapping=T.ACESFilmicToneMapping;
  stage.append(renderer.domElement);
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(36,1,.01,100);
  const room=new RoomEnvironment(), pmrem=new T.PMREMGenerator(renderer);
  scene.environment=pmrem.fromScene(room).texture;
  room.dispose();
  pmrem.dispose();
  const key=new T.DirectionalLight(0xffffff,2.4);
  key.position.set(-4,6,2);
  const rim=new T.DirectionalLight(0xffffff,3);
  rim.position.set(1,2,-4);
  scene.add(key,rim);
  const controls=new OrbitControls(camera,renderer.domElement);
  controls.enablePan=false;
  controls.minDistance=.5;
  controls.maxDistance=20;
  const draw=()=>renderer.render(scene,camera);
  controls.addEventListener('change',draw);
  function reset(){
    camera.position.set(2,3.8,3).setLength(Math.max(4.25,4.7/camera.aspect));
    controls.update();
    draw();
  }
  new ResizeObserver(()=>{
    const {clientWidth:w,clientHeight:h}=stage;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
    reset();
  }).observe(stage);
  el('reset').onclick=reset;
  function zoom(factor){
    camera.position.multiplyScalar(factor);
    controls.update();
  }
  el('plus').onclick=()=>zoom(.8);
  el('minus').onclick=()=>zoom(1.25);
  renderer.domElement.tabIndex=0;
  renderer.domElement.setAttribute('aria-label','Modelo 3D. Usa las flechas para girar y las teclas + y − para ajustar el zoom.');
  renderer.domElement.onkeydown=e=>{
    const keys={ArrowLeft:[0,1,0],ArrowRight:[0,-1,0],ArrowUp:[1,0,0],ArrowDown:[-1,0,0]};
    if(e.key==='+' || e.key==='-') return zoom(e.key==='+' ? .8 : 1.25);
    if(!Object.hasOwn(keys,e.key)) return;
    e.preventDefault();
    camera.position.applyAxisAngle(new T.Vector3(...keys[e.key]).applyQuaternion(camera.quaternion),.14);
    controls.update();
  };
  function expand(full){
    el('visor').classList.toggle('full',full);
    el('expand').setAttribute('aria-pressed',String(full));
    el('expand').title=full?'Cerrar visor ampliado':'Ampliar visor';
    el('expand').setAttribute('aria-label',el('expand').title);
    for(const node of document.querySelectorAll('header,.hero,.section:not(.preview),.preview-copy,footer')) node.inert=full;
  }
  el('expand').onclick=()=>expand(!el('visor').classList.contains('full'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape') expand(false)});

  const viewer=el('visor'), input=el('file'), hint=document.querySelector('.hint');
  const privacy=hint.textContent;
  let current, revision=0;
  function removeModel(){
    if(!current) return;
    scene.remove(current);
    current.geometry.dispose();
    current=null;
  }
  function clear(){
    revision++;
    removeModel();
    viewer.classList.add('empty');
    el('filename').textContent='';
    status.textContent='';
    hint.textContent=privacy;
    draw();
    el('open').focus({preventScroll:true});
  }
  async function load(file){
    const id=++revision;
    if(!file || !/\.stl$/i.test(file.name) || file.size>40*1024*1024){
      status.textContent='Selecciona un STL de hasta 40 MB.';
      return;
    }
    status.textContent='Cargando…';
    try{
      const data=await file.arrayBuffer();
      if(id!==revision) return;
      const mesh=readSTL(data);
      removeModel();
      current=mesh;
      scene.add(mesh);
      viewer.classList.remove('empty');
      el('filename').textContent=file.name;
      hint.textContent='Arrastra para girar · Usa la rueda o dos dedos para acercar';
      reset();
      status.textContent='';
      renderer.domElement.focus({preventScroll:true});
    }catch{
      if(id===revision) status.textContent='No se pudo leer el STL. Prueba con otro archivo.';
    }
  }
  el('open').onclick=el('change').onclick=()=>input.click();
  el('clear').onclick=clear;
  input.onchange=()=>{
    if(input.files.length) load(input.files[0]);
    input.value='';
  };
  viewer.ondragover=e=>{
    e.preventDefault();
    viewer.classList.add('dragging');
  };
  viewer.ondragleave=e=>{
    if(!viewer.contains(e.relatedTarget)) viewer.classList.remove('dragging');
  };
  viewer.ondrop=e=>{
    e.preventDefault();
    viewer.classList.remove('dragging');
    load(e.dataTransfer.files[0]);
  };
}
start().catch(()=>{
  el('open').disabled=true;
  status.textContent='El visor necesita WebGL 2. Prueba con otro navegador.';
});
