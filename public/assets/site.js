(() => {
  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) body.classList.add('reduced-motion');
  body.classList.add('js-ready');

  const progress = document.getElementById('scroll-progress');
  const header = document.getElementById('site-header');
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progress) progress.style.width = `${value}%`;
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.classList.toggle('is-open', open);
      nav.classList.toggle('is-open', open);
    });
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.classList.remove('is-open');
      nav.classList.remove('is-open');
    };
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('pointerdown', event => {
      if (menuButton.getAttribute('aria-expanded') === 'true' && !nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 980) closeMenu(); }, { passive: true });
  }

  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'));
  }

  // Gentle 3D card tilt and interactive globe parallax (desktop pointer only).
  const finePointer = window.matchMedia('(pointer:fine)').matches;
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rx = (0.5 - y) * 5;
        const ry = (x - 0.5) * 7;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
    document.querySelectorAll('[data-globe]').forEach(globe => {
      globe.addEventListener('pointermove', event => {
        const rect = globe.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        const sphere = globe.querySelector('.globe-sphere');
        if (sphere) sphere.style.transform = `rotateX(${-y * 9}deg) rotateY(${x * 12}deg) scale(1.015)`;
      });
      globe.addEventListener('pointerleave', () => {
        const sphere = globe.querySelector('.globe-sphere');
        if (sphere) sphere.style.transform = '';
      });
    });
  }

  // Count-up values when a data metric enters the viewport.
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count);
        const suffix = el.textContent.includes('%') ? '%' : '';
        const start = performance.now();
        const duration = 1150;
        const frame = now => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(target * eased)}${suffix}`;
          if (p < 1 && !reduceMotion) requestAnimationFrame(frame);
          else el.textContent = `${target}${suffix}`;
        };
        if (reduceMotion) el.textContent = `${target}${suffix}`;
        else requestAnimationFrame(frame);
        countObserver.unobserve(el);
      });
    }, { threshold: .6 });
    counters.forEach(el => countObserver.observe(el));
  } else {
    counters.forEach(el => { el.textContent = `${el.dataset.count}${el.textContent.includes('%') ? '%' : ''}`; });
  }

  // Add a subtle pointer-following glow to the large hero area without replacing the native cursor.
  const hero = document.querySelector('.home-hero');
  if (hero && finePointer && !reduceMotion) {
    hero.addEventListener('pointermove', event => {
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
      hero.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
    });
  }

  // Layered 3D photo scenes: desktop pointer tilt and restrained scroll parallax.
  const photoScenes = document.querySelectorAll('[data-photo-scene]');
  if (photoScenes.length && !reduceMotion) {
    if (finePointer) {
      photoScenes.forEach(scene => {
        scene.addEventListener('pointermove', event => {
          const rect = scene.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width - .5;
          const py = (event.clientY - rect.top) / rect.height - .5;
          scene.style.setProperty('--scene-tilt-x', `${px * 5}deg`);
          scene.style.setProperty('--scene-tilt-y', `${-py * 4}deg`);
          scene.style.setProperty('--scene-float-x', `${px * 5}px`);
          scene.style.setProperty('--scene-float-y', `${py * 4}px`);
        });
        scene.addEventListener('pointerleave', () => {
          scene.style.setProperty('--scene-tilt-x', '0deg');
          scene.style.setProperty('--scene-tilt-y', '0deg');
          scene.style.setProperty('--scene-float-x', '0px');
          scene.style.setProperty('--scene-float-y', '0px');
        });
      });
    }
    let sceneTicking = false;
    const updateScenes = () => {
      photoScenes.forEach(scene => {
        const rect = scene.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > window.innerHeight + 80) return;
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.018;
        scene.style.setProperty('--scene-scroll', `${Math.max(-12, Math.min(12, offset))}px`);
      });
      sceneTicking = false;
    };
    window.addEventListener('scroll', () => {
      if (!sceneTicking) { sceneTicking = true; requestAnimationFrame(updateScenes); }
    }, { passive: true });
  }

  // Make source references open in a new tab consistently and safely.
  document.querySelectorAll('a[target="_blank"]').forEach(a => a.setAttribute('rel', 'noopener noreferrer'));

  // Page-specific photo collections. Uploads are discovered at build time from
  // public/photos/<page>/ and rendered here from the generated gallery manifest.
  const galleries = document.querySelectorAll('[data-photo-gallery]');
  if (galleries.length) {
    fetch('/photos/gallery.json', { cache: 'no-store' })
      .then(response => {
        if (!response.ok) throw new Error(`Photo manifest returned ${response.status}`);
        return response.json();
      })
      .then(manifest => {
        let lightbox = document.querySelector('.photo-lightbox');
        if (!lightbox) {
          lightbox = document.createElement('dialog');
          lightbox.className = 'photo-lightbox';
          lightbox.setAttribute('aria-label', 'Expanded photograph');
          const close = document.createElement('button');
          close.className = 'photo-lightbox-close';
          close.type = 'button';
          close.setAttribute('aria-label', 'Close photograph');
          close.textContent = '×';
          const image = document.createElement('img');
          image.className = 'photo-lightbox-image';
          image.alt = '';
          const caption = document.createElement('p');
          caption.className = 'photo-lightbox-caption';
          lightbox.append(close, image, caption);
          document.body.append(lightbox);
          close.addEventListener('click', () => lightbox.close());
          lightbox.addEventListener('click', event => {
            if (event.target === lightbox) lightbox.close();
          });
          lightbox.addEventListener('close', () => { image.src = ''; });
        }
        const lightboxImage = lightbox.querySelector('.photo-lightbox-image');
        const lightboxCaption = lightbox.querySelector('.photo-lightbox-caption');

        galleries.forEach(section => {
          const slug = section.dataset.galleryPage || 'home';
          const items = Array.isArray(manifest[slug]) ? manifest[slug] : [];
          const grid = section.querySelector('[data-photo-grid]');
          const count = section.querySelector('[data-photo-count]');
          if (!grid) return;
          if (count) count.textContent = items.length
            ? `${String(items.length).padStart(2, '0')} PHOTOGRAPH${items.length === 1 ? '' : 'S'} IN THIS COLLECTION`
            : 'PHOTO COLLECTION · BEING CURATED';
          if (!items.length) return;

          // Keep the locally bundled owner-supplied seed visible until at least
          // one curated source image loads successfully. This avoids a blank
          // gallery when a publisher blocks hotlinking or an image URL changes.
          const seedCard = grid.querySelector('.gallery-seed');
          let firstCuratedImageLoaded = false;
          items.forEach((item, index) => {
            if (!item || typeof item.src !== 'string') return;
            const figure = document.createElement('figure');
            figure.className = 'photo-card';
            figure.dataset.reveal = '';
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'photo-card-open';
            button.setAttribute('aria-label', `Enlarge photograph: ${item.caption || item.alt || `Image ${index + 1}`}`);
            const image = document.createElement('img');
            image.alt = item.alt || item.caption || 'Portfolio photograph';
            image.loading = 'lazy';
            image.decoding = 'async';
            image.addEventListener('error', () => figure.remove(), { once: true });
            image.addEventListener('load', () => {
              if (!firstCuratedImageLoaded) {
                firstCuratedImageLoaded = true;
                seedCard?.remove();
              }
            }, { once: true });
            const zoom = document.createElement('span');
            zoom.className = 'photo-card-zoom';
            zoom.setAttribute('aria-hidden', 'true');
            zoom.textContent = '↗';
            button.append(image, zoom);
            button.addEventListener('click', () => {
              lightboxImage.src = item.src;
              lightboxImage.alt = image.alt;
              lightboxCaption.textContent = item.credit ? `${item.caption || ''} · Image: ${item.credit}` : (item.caption || '');
              if (typeof lightbox.showModal === 'function') lightbox.showModal();
            });
            const figcaption = document.createElement('figcaption');
            const captionText = document.createElement('span');
            captionText.textContent = item.caption || '';
            figcaption.append(captionText);
            if (item.credit) {
              const credit = document.createElement('small');
              credit.className = 'photo-credit';
              credit.textContent = `Image: ${item.credit}`;
              figcaption.append(credit);
            }
            if (item.sourceUrl) {
              const source = document.createElement('a');
              source.className = 'photo-source-link';
              source.href = item.sourceUrl;
              source.target = '_blank';
              source.rel = 'noopener noreferrer';
              source.textContent = 'View source ↗';
              source.setAttribute('aria-label', `View original image source for ${item.caption || 'this photograph'}`);
              figcaption.append(source);
            }
            figure.append(button, figcaption);
            grid.append(figure);
            image.src = item.src;
          });
          grid.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-visible'));
        });
      })
      .catch(error => console.warn('Photo galleries could not be loaded:', error));
  }

  root.classList.add('portfolio-ready');
})();
