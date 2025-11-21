// Intersection Observer for fade-in animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1,
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Add visible class to child elements
      const heading = entry.target.querySelector('h1');
      const paragraph = entry.target.querySelector('p');
      const artistItems = entry.target.querySelectorAll('.artist-item');

      if (heading) heading.classList.add('visible');
      if (paragraph) paragraph.classList.add('visible');

      artistItems.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add('visible');
        }, index * 100); // Stagger the appearance of artist items
      });
    }
  });
}, observerOptions);

// Observe all content blocks
document.querySelectorAll('.content-block').forEach(block => {
  observer.observe(block);
});

// Parallax scroll effect
let ticking = false;
const parallaxElements = document.querySelectorAll(
  '.profile-container, .content-section'
);

function updateParallax() {
  parallaxElements.forEach(element => {
    const rect = element.getBoundingClientRect();
    const centerPoint = window.innerHeight / 2;
    const distanceFromCenter = rect.top + rect.height / 2 - centerPoint;

    // Calculate parallax intensity based on distance from center
    const parallaxIntensity = (distanceFromCenter / window.innerHeight) * 30;

    // Apply transform with different directions based on element position
    if (element.classList.contains('profile-container')) {
      element.style.transform = `translateY(${-parallaxIntensity}px) translateZ(50px)`;
    } else {
      element.style.transform = `translateY(${parallaxIntensity}px) translateZ(30px)`;
    }
  });

  ticking = false;
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
      });
    }
  });
});

// Handle scroll events with requestAnimationFrame
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateParallax();
    });
    ticking = true;
  }
});

// Initial update
updateParallax();

// Handle text shuffle animation (from your existing script)
const randomChar = () => {
  const possible =
    '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~' +
    '0123456789' +
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ' +
    'abcdefghijklmnopqrstuvwxyz';
  return possible.charAt(Math.floor(Math.random() * possible.length));
};

const mask = (chars, progress) => {
  return chars
    .map((char, index) => {
      const position = (index + 1) / chars.length;
      return position > progress ? randomChar() : char;
    })
    .join('');
};

const shuffleText = el => {
  const chars = el.textContent.split('');
  const params = { progress: 0 };

  anime({
    targets: params,
    progress: 1,
    delay: 500,
    duration: 2000,
    easing: 'easeInOutQuad',
    update: () => {
      el.textContent = mask(chars, params.progress);
    },
  });
};

// Initialize shuffle animation
window.addEventListener('load', () => {
  const headers = document.querySelectorAll('h1');
  headers.forEach(header => {
    shuffleText(header); // Start shuffling immediately
    setInterval(() => shuffleText(header), 5000); // Continue shuffling at intervals
  });
});

function scrollToNextSection() {
  // Scrolls to the next content section smoothly
  window.scrollBy({
    top: window.innerHeight,
    left: 0,
    behavior: 'smooth',
  });
}
