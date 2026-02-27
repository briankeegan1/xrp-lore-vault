// ===== PARTICLE BACKGROUND =====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: -1000, y: -1000 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

document.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.7
      ? `rgba(255, ${Math.floor(Math.random() * 100 + 50)}, 0, ${this.opacity})`
      : `rgba(255, ${Math.floor(Math.random() * 100 + 150)}, ${Math.floor(Math.random() * 50)}, ${this.opacity * 0.5})`;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Mouse interaction
    const dx = this.x - mouse.x;
    const dy = this.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 120) {
      const force = (120 - dist) / 120;
      this.x += dx * force * 0.02;
      this.y += dy * force * 0.02;
    }

    // Wrap around
    if (this.x < -10) this.x = canvas.width + 10;
    if (this.x > canvas.width + 10) this.x = -10;
    if (this.y < -10) this.y = canvas.height + 10;
    if (this.y > canvas.height + 10) this.y = -10;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

// Create particles
const particleCount = Math.min(80, Math.floor(window.innerWidth * window.innerHeight / 15000));
for (let i = 0; i < particleCount; i++) {
  particles.push(new Particle());
}

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 102, 0, ${0.06 * (1 - dist / 150)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  drawConnections();
  requestAnimationFrame(animateParticles);
}

animateParticles();

// ===== NAV SCROLL =====
const nav = document.getElementById('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  nav.classList.toggle('scrolled', scrollY > 50);
  lastScroll = scrollY;
});

// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '72px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(6, 8, 13, 0.95)';
    navLinks.style.flexDirection = 'column';
    navLinks.style.padding = '24px';
    navLinks.style.gap = '16px';
    navLinks.style.backdropFilter = 'blur(20px)';
    navLinks.style.borderBottom = '1px solid var(--border)';
  });
}

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll(
  '.riddle-card, .lore-card, .tl-card, .army-card, .conn-item, .riddler-card, .deep-lore-card'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger the animation
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

revealElements.forEach(el => revealObserver.observe(el));

// ===== ACCORDION =====
document.querySelectorAll('.lore-acc-header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.lore-acc-item').forEach(i => {
      i.classList.remove('open');
    });

    // Open clicked (if wasn't open)
    if (!isOpen) {
      item.classList.add('open');
    }
  });
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      // Close mobile nav
      if (window.innerWidth <= 768) {
        navLinks.style.display = 'none';
      }
    }
  });
});

// ===== PARALLAX ON HERO PHOENIX =====
const phoenixContainer = document.querySelector('.phoenix-container');

window.addEventListener('scroll', () => {
  if (phoenixContainer) {
    const scrollY = window.scrollY;
    const opacity = Math.max(0, 0.25 - scrollY * 0.0003);
    const scale = 1 + scrollY * 0.0002;
    phoenixContainer.style.opacity = opacity;
    phoenixContainer.style.transform = `scale(${scale})`;
  }
});

// ===== TYPING EFFECT ON HERO =====
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  heroTitle.style.opacity = '0';
  heroTitle.style.transform = 'translateY(30px)';
  heroTitle.style.transition = 'all 1s ease-out 0.3s';

  setTimeout(() => {
    heroTitle.style.opacity = '1';
    heroTitle.style.transform = 'translateY(0)';
  }, 100);
}

const heroSub = document.querySelector('.hero-sub');
if (heroSub) {
  heroSub.style.opacity = '0';
  heroSub.style.transform = 'translateY(20px)';
  heroSub.style.transition = 'all 1s ease-out 0.6s';

  setTimeout(() => {
    heroSub.style.opacity = '1';
    heroSub.style.transform = 'translateY(0)';
  }, 100);
}

const heroCta = document.querySelector('.hero-cta');
if (heroCta) {
  heroCta.style.opacity = '0';
  heroCta.style.transform = 'translateY(20px)';
  heroCta.style.transition = 'all 1s ease-out 0.9s';

  setTimeout(() => {
    heroCta.style.opacity = '1';
    heroCta.style.transform = 'translateY(0)';
  }, 100);
}

// ===== 589 NUMBER ANIMATION =====
const big589 = document.querySelector('.big-number-display');
if (big589) {
  const observer589 = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          big589.style.animation = 'glow589 2s ease-in-out infinite alternate';
          observer589.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  observer589.observe(big589);
}

// Add the glow animation
const style = document.createElement('style');
style.textContent = `
  @keyframes glow589 {
    from {
      text-shadow: 0 0 10px rgba(255, 170, 0, 0.1);
      filter: brightness(1);
    }
    to {
      text-shadow: 0 0 40px rgba(255, 170, 0, 0.4), 0 0 80px rgba(255, 102, 0, 0.2);
      filter: brightness(1.1);
    }
  }
`;
document.head.appendChild(style);

// ===== TIMELINE ANIMATION ON SCROLL =====
const tlItems = document.querySelectorAll('.tl-item');
const tlObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
        tlObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

tlItems.forEach(item => {
  const isRight = item.classList.contains('right');
  item.style.opacity = '0';
  item.style.transform = `translateX(${isRight ? '30px' : '-30px'})`;
  item.style.transition = 'all 0.6s ease-out';
  tlObserver.observe(item);
});

// ===== RIDDLE CARD HOVER TILT EFFECT =====
document.querySelectorAll('.riddle-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / centerY * -2;
    const rotateY = (x - centerX) / centerX * 2;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
});

console.log('%c XRP Lore Vault ', 'background: linear-gradient(135deg, #ff6600, #ff2200); color: white; font-size: 16px; padding: 8px 16px; border-radius: 4px; font-weight: bold;');
console.log('%c "On the inside, I\'m a really bearable guy." - David Schwartz ', 'color: #ffaa00; font-style: italic;');
