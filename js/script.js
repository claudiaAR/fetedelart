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

      const fallbackCards = data.instagram.images.slice(
        0,
        printGrid.cards.length,
      );

      const renderCards = (cards) => {
        instagramGrid.replaceChildren();

        cards.slice(0, printGrid.cards.length).forEach((image, index) => {
          const cardConfig = printGrid.cards[index];
          const card = document.createElement('article');
          card.className = `archive-card ${cardConfig.className}`.trim();

          const top = document.createElement('div');
          top.className = 'archive-card-top';

          const label = document.createElement('p');
          label.className = 'archive-card-label';
          label.textContent = `${cardConfig.number} / ${cardConfig.label}`;

          const title = document.createElement('h3');
          title.className = 'archive-card-title';
          title.textContent = image.title || 'Instagram artwork';

          top.append(label, title);

          if (image.date) {
            const parsedDate = new Date(image.date);
            const date = document.createElement('p');
            date.className = 'archive-card-date';
            date.textContent = Number.isNaN(parsedDate.getTime())
              ? image.date
              : parsedDate.toLocaleString('sv-SE', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                });
            top.append(date);
          }

          const link = document.createElement('a');
          link.className = 'archive-card-image';
          link.href = image.url || data.instagram.url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';

          const photo = document.createElement('img');
          photo.src = image.src;
          photo.alt = image.alt || 'Instagram artwork';
          photo.loading = 'lazy';
          link.appendChild(photo);

          const details = document.createElement('div');
          details.className = 'archive-card-details';
          details.innerHTML = `
            <p>Mått: ${image.size || 'Se inlägget'}</p>
            <p>Upplaga: ${image.edition || 'Digitalt verk'}</p>
            <p>Teknik: ${image.technique || 'Instagram'}</p>
          `;

          const footer = document.createElement('p');
          footer.className = 'archive-card-footer';
          footer.textContent = `${cardConfig.number}  ${image.category || cardConfig.label}`;

          card.append(top, link, details, footer);
          instagramGrid.appendChild(card);
        });

        window.setTimeout(() => {
          if (window.instgrm?.Embeds?.process) {
            window.instgrm.Embeds.process();
          }
        }, 0);
      };

      renderCards(fallbackCards);

      if (data.instagram.feedUrl) {
        fetch(`${data.instagram.feedUrl}?v=${Date.now()}`)
          .then((response) => {
            if (!response.ok) throw new Error('Instagram feed unavailable');
            return response.json();
          })
          .then((feed) => {
            if (feed.posts?.length) {
              const liveCards = feed.posts.map((post, index) => ({
                ...fallbackCards[index],
                ...post,
                alt: post.alt,
              }));
              renderCards(liveCards);
            }
          })
          .catch(() => renderCards(fallbackCards));
      }

      if (window.instgrm?.Embeds?.process) {
        window.instgrm.Embeds.process();
      }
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

    const membersMenu = document.querySelector('#members-menu');
    const membersBackdrop = document.querySelector('#members-menu-backdrop');
    const membersOpen = document.querySelector('#members-menu-open');
    const membersClose = document.querySelector('#members-menu-close');

    if (
      membersMenu &&
      membersBackdrop &&
      membersOpen &&
      membersClose &&
      data.membersMenu
    ) {
      const menu = data.membersMenu;

      document.querySelector('#members-menu-kicker').textContent = menu.kicker;
      document.querySelector('#members-menu-title').textContent = menu.title;
      document.querySelector('#members-menu-lead').textContent = menu.lead;
      document.querySelector('#members-menu-description').textContent =
        menu.description;

      const menuImage = document.querySelector('#members-menu-image');
      menuImage.src = menu.image;
      menuImage.alt = menu.imageAlt;

      document.querySelector('#members-menu-caption').textContent =
        menu.caption;

      const memberMenuList = document.querySelector('#members-menu-list');
      memberMenuList.replaceChildren();
      data.members.forEach((member) => {
        const item = document.createElement('li');
        item.textContent = member;
        memberMenuList.appendChild(item);
      });

      document.querySelector('#members-menu-footer').textContent = menu.footer;

      const openMembersMenu = () => {
        membersMenu.classList.add('is-open');
        membersBackdrop.classList.add('is-open');
        membersMenu.setAttribute('aria-hidden', 'false');
        membersBackdrop.setAttribute('aria-hidden', 'false');
        membersOpen.setAttribute('aria-expanded', 'true');
        document.body.classList.add('members-menu-open');
        membersClose.focus();
      };

      const closeMembersMenu = () => {
        membersMenu.classList.remove('is-open');
        membersBackdrop.classList.remove('is-open');
        membersMenu.setAttribute('aria-hidden', 'true');
        membersBackdrop.setAttribute('aria-hidden', 'true');
        membersOpen.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('members-menu-open');
        membersOpen.focus();
      };

      membersOpen.addEventListener('click', openMembersMenu);
      membersClose.addEventListener('click', closeMembersMenu);
      membersBackdrop.addEventListener('click', closeMembersMenu);

      document.addEventListener('keydown', (event) => {
        if (
          event.key === 'Escape' &&
          membersMenu.classList.contains('is-open')
        ) {
          closeMembersMenu();
        }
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
