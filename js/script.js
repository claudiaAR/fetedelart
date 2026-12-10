let pressAnimation = null;

fetch('data/mock.json')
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

      data.instagram.images.forEach((image) => {
        const link = document.createElement('a');
        link.href = image.url || data.instagram.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        const photo = document.createElement('img');
        photo.src = image.src;
        photo.alt = image.alt;
        photo.loading = 'lazy';

        link.appendChild(photo);
        instagramGrid.appendChild(link);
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
