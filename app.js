// ── Three.js 3D Background ──────────────────────────────────────────────────
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg'), alpha: true, antialias: true });
renderer.setPixelRatio(devicePixelRatio);
renderer.setSize(innerWidth, innerHeight);
camera.position.z = 30;

// Stars
const starGeo = new THREE.BufferGeometry();
const starCount = 2000;
const positions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount * 3; i++) positions[i] = (Math.random() - 0.5) * 300;
starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const starMat = new THREE.PointsMaterial({ color: 0x00f5ff, size: 0.3, transparent: true, opacity: 0.7 });
scene.add(new THREE.Points(starGeo, starMat));

// Floating geometric shapes
const shapes = [];
const geoms = [
  new THREE.OctahedronGeometry(1.5),
  new THREE.TetrahedronGeometry(1.5),
  new THREE.IcosahedronGeometry(1.2),
  new THREE.OctahedronGeometry(1),
  new THREE.TetrahedronGeometry(1),
];
const colors = [0x00f5ff, 0x7b2fff, 0x00f5ff, 0x7b2fff, 0x00f5ff];

geoms.forEach((g, i) => {
  const mat = new THREE.MeshBasicMaterial({ color: colors[i], wireframe: true, transparent: true, opacity: 0.25 });
  const mesh = new THREE.Mesh(g, mat);
  mesh.position.set((Math.random() - 0.5) * 60, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 20 - 10);
  mesh.userData = { rx: Math.random() * 0.005 + 0.002, ry: Math.random() * 0.005 + 0.002 };
  scene.add(mesh);
  shapes.push(mesh);
});

// Grid plane
const gridHelper = new THREE.GridHelper(200, 40, 0x00f5ff, 0x0a1628);
gridHelper.position.y = -20;
gridHelper.material.opacity = 0.15;
gridHelper.material.transparent = true;
scene.add(gridHelper);

// Mouse parallax
let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', e => {
  mouseX = (e.clientX / innerWidth - 0.5) * 0.5;
  mouseY = (e.clientY / innerHeight - 0.5) * 0.5;
});

// Scroll-based camera
let scrollY = 0;
window.addEventListener('scroll', () => { scrollY = window.scrollY; });

function animate() {
  requestAnimationFrame(animate);
  shapes.forEach(s => { s.rotation.x += s.userData.rx; s.rotation.y += s.userData.ry; });
  camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
  camera.position.y += (-mouseY * 5 - camera.position.y) * 0.05;
  camera.position.z = 30 - scrollY * 0.01;
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// ── 3D Card Tilt on Mouse ───────────────────────────────────────────────────
document.querySelectorAll('.card-3d').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `translateY(-8px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── Hamburger Menu ──────────────────────────────────────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  document.querySelector('#navbar ul').classList.toggle('open');
});

// ── Scroll Reveal ───────────────────────────────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card-3d, .project-card, .about-card, .skill-category, .contact-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ── Active Nav Highlight ────────────────────────────────────────────────────
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('#navbar ul a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (scrollY >= s.offsetTop - 200) current = s.id; });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--cyan)' : '';
  });
});
