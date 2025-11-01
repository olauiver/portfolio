// script.js
const portfolio = document.getElementById('portfolio');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

fetch('images/categories.json')
  .then(res => {
    if (!res.ok) throw new Error('Could not load images/categories.json');
    return res.json();
  })
  .then(categories => {
    categories.forEach(category => createCategorySection(category));
  })
  .catch(err => {
    console.error('Error loading categories.json:', err);
  });

function createCategorySection(category) {
  const section = document.createElement('section');
  const title = document.createElement('h2');
  title.textContent = capitalize(category);
  section.appendChild(title);

  const gallery = document.createElement('div');
  gallery.className = 'gallery';
  section.appendChild(gallery);

  portfolio.appendChild(section);

  const maxImages = 30;
  const checks = [];
  for (let i = 1; i <= maxImages; i++) {
    const fileNum = String(i).padStart(2, '0');
    const imgSrc = `images/${category}/${fileNum}.jpg`;
    checks.push(
      fetch(imgSrc, { method: 'GET' })
        .then(res => {
          if (res.ok) {
            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = `${category} ${fileNum}`;
            img.loading = 'lazy';
            img.addEventListener('click', () => {
              lightbox.style.display = 'flex';
              lightbox.setAttribute('aria-hidden', 'false');
              lightboxImg.src = imgSrc;
            });
            gallery.appendChild(img);
          }
        })
        .catch(() => { /* ignore missing images */ })
    );
  }

  Promise.all(checks).then(() => {
    if (gallery.querySelectorAll('img').length) {
      Macy({
        container: gallery,
        trueOrder: false,
        waitForImages: true,
        margin: 15,
        columns: 3,
        breakAt: { 1200: 3, 940: 2, 520: 1 }
      });
    } else {
      section.remove();
    }
  });
}

function capitalize(s) {
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    lightbox.style.display = 'none';
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
  }
});