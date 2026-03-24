
const services = [
  {
    title: "Underwater Research Lab",
    photos: [
      { src: "https://images.unsplash.com/photo-1504198322253-cfa87a0ff25f?w=800&q=80", label: "Research Platform" },
      { src: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=800&q=80", label: "Ocean Simulation" },
      { src: "https://images.unsplash.com/photo-1551244072-5d12893278bc?w=800&q=80", label: "Wave Studies" }
    ],
    description: "At IIT Jammu a unique and first kind of research platform is developed with a size of 25ft × 20ft which has similar facility of ocean including waves and artificial noise injection process in ocean.",
    readMoreLink: "#underwater-lab"
  },
  {
    title: "AADHRIT Lab",
    photos: [
      { src: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=800&q=80", label: "AADHRIT Lab" },
      { src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80", label: "Smart Grid Systems" },
      { src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80", label: "Micro Grid Demo" }
    ],
    description: "AADHRIT Lab is designed to test and demonstrate the real-time operation of Micro/Smart Grid solutions developed by the research group.",
    readMoreLink: "#aadhrit-lab"
  },
  {
    title: "Low Voltage Lab 1",
    photos: [
      { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", label: "Low Voltage Lab 1" },
      { src: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80", label: "Desktop Workstations" },
      { src: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80", label: "Computing Cluster" }
    ],
    description: "This lab is furnished with thirty numbers of high configuration desktops, providing students and researchers with powerful computing resources for advanced simulations.",
    readMoreLink: "#low-voltage-lab1"
  },
  {
    title: "Low Voltage Lab 2",
    photos: [
      { src: "https://images.unsplash.com/photo-1532094349884-543559371944?w=800&q=80", label: "Low Voltage Lab 2" },
      { src: "https://images.unsplash.com/photo-1564069114551-7a949d6f2dbe?w=800&q=80", label: "Research Equipment" },
      { src: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&q=80", label: "Practical Sessions" }
    ],
    description: "This lab lays the foundation stone for students of Electrical Engineering, equipping them with essential hands-on exposure to fundamental electrical systems and circuits.",
    readMoreLink: "#low-voltage-lab2"
  },
  {
    title: "High Voltage Lab",
    photos: [
      { src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80", label: "High Voltage Lab" },
      { src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80", label: "Transformers & Generators" },
      { src: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80", label: "Hands-on Learning" }
    ],
    description: "Equipped with various high voltage equipments like transformers, motors, generators, and winding machines, giving experience of hands-on learning in a supervised research environment.",
    readMoreLink: "#high-voltage-lab"
  }
];

function buildCard(s, idx) {
  const card = document.createElement('div');
  card.className = 'card';

  // Corner bracket decoration (bottom-right)
  const cornerBR = document.createElement('div');
  cornerBR.className = 'corner-br';
  card.appendChild(cornerBR);

  // Carousel
  const carousel = document.createElement('div');
  carousel.className = 'carousel';

  const track = document.createElement('div');
  track.className = 'carousel-track';
  s.photos.forEach(p => {
    const img = document.createElement('img');
    img.src = p.src;
    img.alt = p.label;
    img.loading = 'lazy';
    track.appendChild(img);
  });
  carousel.appendChild(track);

  const overlay = document.createElement('div');
  overlay.className = 'slide-overlay';
  carousel.appendChild(overlay);

  const labelEl = document.createElement('div');
  labelEl.className = 'slide-label';
  labelEl.textContent = s.photos[0].label;
  carousel.appendChild(labelEl);

  const dots = document.createElement('div');
  dots.className = 'carousel-dots';
  s.photos.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goTo(i));
    dots.appendChild(d);
  });
  carousel.appendChild(dots);

  const prev = document.createElement('button');
  prev.className = 'carousel-btn prev';
  prev.innerHTML = '&#8249;';
  const next = document.createElement('button');
  next.className = 'carousel-btn next';
  next.innerHTML = '&#8250;';
  carousel.appendChild(prev);
  carousel.appendChild(next);

  let cur = 0;
  function goTo(i) {
    cur = (i + s.photos.length) % s.photos.length;
    track.style.transform = `translateX(-${cur * 100}%)`;
    labelEl.textContent = s.photos[cur].label;
    dots.querySelectorAll('.dot').forEach((d, j) => d.classList.toggle('active', j === cur));
  }
  prev.addEventListener('click', () => goTo(cur - 1));
  next.addEventListener('click', () => goTo(cur + 1));

  let timer = setInterval(() => goTo(cur + 1), 3800 + idx * 370);
  carousel.addEventListener('mouseenter', () => clearInterval(timer));
  carousel.addEventListener('mouseleave', () => { timer = setInterval(() => goTo(cur + 1), 3800 + idx * 370); });

  // Title bar
  const titleBar = document.createElement('div');
  titleBar.className = 'card-title-bar';
  titleBar.innerHTML = `
    <span class="title-index">0${idx + 1}</span>
    <h2>${s.title}</h2>
    <span class="title-pip"></span>
  `;

  // Body
  const body = document.createElement('div');
  body.className = 'card-body';
  const p = document.createElement('p');
  p.textContent = s.description;
  body.appendChild(p);

  // Read more
  const rmWrap = document.createElement('div');
  rmWrap.className = 'read-more-wrap';
  const rm = document.createElement('a');
  rm.className = 'read-more';
  rm.href = s.readMoreLink;
  rm.innerHTML = `Read More <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13L13 3M7 3h6v6"/></svg>`;
  rmWrap.appendChild(rm);

  card.appendChild(carousel);
  card.appendChild(titleBar);
  card.appendChild(body);
  card.appendChild(rmWrap);

  // 3D tilt on mouse move
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const ry = ((x - cx) / cx) * 5;
    const rx = -((y - cy) / cy) * 3.5;
    card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
    card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    card.style.setProperty('--mx', ((x / rect.width) * 100).toFixed(1) + '%');
    card.style.setProperty('--my', ((y / rect.height) * 100).toFixed(1) + '%');
  });
  card.addEventListener('mouseleave', () => {
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });

  return card;
}

const grid = document.getElementById('grid');
services.forEach((s, i) => grid.appendChild(buildCard(s, i)));

// Cursor glow
const glow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});