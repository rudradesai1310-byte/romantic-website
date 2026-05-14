/* ============================================
   INTERACTIONS.JS — 3D Object Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initLetterAccordions();
  initCardTilt();
  initTypingEffect();
});

/* ── Open When Letter Accordions ── */
function initLetterAccordions() {
  const letters = document.querySelectorAll('.letter');

  letters.forEach(letter => {
    const header = letter.querySelector('.letter-header');
    if (!header) return;

    header.addEventListener('click', () => {
      // Close all others
      letters.forEach(l => {
        if (l !== letter) l.classList.remove('open');
      });

      // Toggle this one
      letter.classList.toggle('open');
    });
  });
}

/* ── 3D Card Tilt on Mouse Move ── */
function initCardTilt() {
  const cards = document.querySelectorAll('.feature-card, .tool-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * 8; // max 8deg
      const rotateX = ((centerY - y) / centerY) * 8;

      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ── Typing effect for hero subtitle ── */
function initTypingEffect() {
  const subtitle = document.querySelector('.hero-subtitle');
  if (!subtitle) return;

  const fullText = subtitle.textContent;
  subtitle.textContent = '';
  subtitle.style.borderRight = '2px solid var(--blush)';

  let i = 0;
  const speed = 60;

  function typeChar() {
    if (i < fullText.length) {
      subtitle.textContent += fullText.charAt(i);
      i++;
      setTimeout(typeChar, speed);
    } else {
      // Remove cursor after typing
      setTimeout(() => {
        subtitle.style.borderRight = 'none';
      }, 1000);
    }
  }

  // Start typing after a small delay
  setTimeout(typeChar, 800);
}
