let pressAnimation = null;

fetch(`data/mock.json?v=${Date.now()}`)
  .then((response) => {
    if (!response.ok) {
      throw new Error('Could not load data/mock.json');
    }
    return response.json();
  })
  .then((data) => {
    document.title = document.body.classList.contains('members-page')
      ? `Medlemmar | ${data.title}`
      : data.title;

    const pageTitle = document.querySelector('#page-title');
    if (pageTitle) {
      pageTitle.textContent = data.title;
    }

    const membersHeading = document.querySelector('#members-heading');
    if (membersHeading) {
      membersHeading.textContent = data.heading;
    }

    const memberList = document.querySelector('#member-list');
    if (memberList) {
      memberList.replaceChildren();

      data.members.forEach((member) => {
        const listItem = document.createElement('li');
        listItem.textContent = member;
        memberList.appendChild(listItem);
      });
    }

    const instagramLink = document.querySelector('#instagram-link');
    if (instagramLink) {
      instagramLink.href = data.instagram.url;
      instagramLink.setAttribute('aria-label', data.instagram.label);
    }

    const instagramGrid = document.querySelector('#instagram-grid');
    if (instagramGrid && data.instagram.images) {
      instagramGrid.replaceChildren();

      const printGrid = data.printGrid;

      const printGridKicker = document.querySelector('.print-kicker');
      const printGridTitle = document.querySelector('#instagram-heading');
      const printGridMeta = document.querySelector('.print-meta p');

      if (printGridKicker) printGridKicker.textContent = printGrid.kicker;
      if (printGridTitle) printGridTitle.textContent = printGrid.title;
      if (printGridMeta) printGridMeta.textContent = printGrid.meta;

      const printCards = data.instagram.images.slice(0, printGrid.cards.length);

      printCards.forEach((image, index) => {
        const cardConfig = printGrid.cards[index];
        const { label, number, heading, className } = cardConfig;
        const card = document.createElement('article');
        card.className = `print-card ${className}`.trim();

        const link = document.createElement('a');
        link.className = 'print-card-image';
        link.href = image.url || data.instagram.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        const photo = document.createElement('img');
        photo.src = image.src;
        photo.alt = image.alt;
        photo.loading = 'lazy';
        link.appendChild(photo);

        if (heading) {
          const title = document.createElement('h3');
          title.className = 'print-card-heading';
          title.textContent = heading;
          link.appendChild(title);
        }

        if (cardConfig.reelLabel) {
          const reel = document.createElement('span');
          reel.className = 'print-reel';
          reel.textContent = cardConfig.reelLabel;
          link.appendChild(reel);
        }

        const caption = document.createElement('span');
        caption.className = 'print-card-label';
        caption.textContent = `${number} / ${label}`;

        card.append(link, caption);
        instagramGrid.appendChild(card);
      });
    }

    const pressContainer = document.querySelector('#press-animation');
    if (pressContainer && window.lottie) {
      fetch('data/press.json')
        .then((response) => {
          if (!response.ok) throw new Error('Could not load press.json');
          return response.json();
        })
        .then((animationData) => {
          pressAnimation = window.lottie.loadAnimation({
            container: pressContainer,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            animationData,
          });

          pressAnimation.setSpeed(0.5);
        })
        .catch((error) => console.error(error));
    }

    const animationToggle = document.querySelector('#animation-toggle');
    if (animationToggle) {
      animationToggle.addEventListener('click', () => {
        const animationsPaused =
          document.body.classList.toggle('animations-paused');

        if (pressAnimation) {
          animationsPaused ? pressAnimation.pause() : pressAnimation.play();
        }

        animationToggle.setAttribute('aria-pressed', String(animationsPaused));
        animationToggle.setAttribute(
          'aria-label',
          animationsPaused ? 'Resume animations' : 'Pause animations',
        );
        animationToggle.classList.toggle('is-paused', animationsPaused);
      });
    }
  })
  .catch((error) => console.error(error));

const rollerCursor = document.querySelector('#roller-cursor');

if (
  rollerCursor &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches
) {
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  rollerCursor.style.left = `${currentX}px`;
  rollerCursor.style.top = `${currentY}px`;
  rollerCursor.classList.add('is-visible');

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;

    targetX = event.clientX;
    targetY = event.clientY;
  });

  document.documentElement.addEventListener('mouseleave', () => {
    rollerCursor.classList.remove('is-visible');
  });

  document.documentElement.addEventListener('mouseenter', () => {
    rollerCursor.classList.add('is-visible');
  });

  window.addEventListener('pointerdown', () => {
    rollerCursor.classList.add('is-pressed');
  });

  window.addEventListener('pointerup', () => {
    rollerCursor.classList.remove('is-pressed');
  });

  function moveRollerCursor() {
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    rollerCursor.style.left = `${currentX}px`;
    rollerCursor.style.top = `${currentY}px`;
    requestAnimationFrame(moveRollerCursor);
  }

  moveRollerCursor();
}
