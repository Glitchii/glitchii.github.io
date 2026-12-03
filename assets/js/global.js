// Shared header, project-menu, and theme behavior for every page.
const projectsObject = [
    {
        name: 'TempFile',
        brief: 'Temp file storing',
        description: 'A website that temporarily stores files that get deleted at a certain (chosen) time or date.',
        image: '/assets/imgs/tempfile.png',
        link: 'https://tempfiles.co/',
        cta: 'Website',
        imageAlt: 'TempFile screenshot',
    },
    {
        name: 'EmbedBuilder',
        brief: 'Discord Embed Builder',
        description: 'Shows how a discord embed would look like from JSON input. The JSON data can then be used for my bot or any other that has embed command and uses the JSON format',
        image: 'https://raw.githubusercontent.com/Glitchii/embedbuilder/master/assets/media/gui.png',
        link: 'https://github.com/Glitchii/embedbuilder',
        cta: 'Try it out',
        cardClass: 'embCard',
        imageAlt: 'EmbedBuilder screenshot',
        unequal: true,
    },
    {
        name: 'Rickroll-terminal',
        brief: 'Commandline tools',
        description: 'A small bash script that turns your terminal name and host into a Rickroll after each command.',
        image: '/assets/imgs/bash.svg',
        link: 'https://github.com/Glitchii/rickroll-terminal',
        cta: 'View source',
        imageAlt: 'Bash logo',
    },
    {
        name: 'Cli tools',
        brief: 'Commandline tools',
        description: 'Small cli tools I made because I find myself to need them quite a lot.',
        image: '/assets/imgs/bash.svg',
        link: 'https://github.com/Glitchii/command-line-tools',
        cta: 'View source',
        imageAlt: 'Bash logo',
    },
    {
        name: 'Troy',
        brief: 'Discord bot',
        description: 'A Discord bot built for fun, music, moderation, and games, with a customisable prefix, custom commands, custom welcome and goodbye messages etc. No longer maintained, now open source.',
        image: '/assets/imgs/Troy.png',
        link: 'https://github.com/Glitchii/Troy',
        cta: 'View source',
        imageAlt: 'Troy bot screenshot',
    },

];

const renderMenuProjects = () => {
    const defaultMenuProject = document.querySelector('.menuStuff .projects .project');
    if (!defaultMenuProject)
        return;

    for (const obj of projectsObject) {
        const newCard = defaultMenuProject.cloneNode(true);
        const image = newCard.querySelector('.top img');

        newCard.querySelector('.desc.name').innerText = obj.name;
        newCard.querySelector('.desc.small').innerText = obj.brief;
        image.src = obj.image;
        image.alt = obj.imageAlt || `${obj.name} preview`;
        newCard.querySelector('.desc.smaller').href = obj.link;
        obj.unequal && image.classList.add('unequal');
        obj.description && newCard.setAttribute('title', obj.description);

        newCard.classList.remove('hidden');
        defaultMenuProject.parentElement.insertBefore(newCard, defaultMenuProject);
    }
};

addEventListener('DOMContentLoaded', () => {
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme)
        document.body.classList.add(currentTheme);

    setTimeout(() => document.body.classList.remove('notLoaded'), 350);
    document.querySelector('noscript')?.remove();

    const body = document.body;
    const header = document.querySelector('header');
    const panels = ['projects', 'contact'];
    const contactLink = header?.querySelector('.menuLink.contact a');

    // Opens a header panel (projects or contact). Closes the menu if that panel is already open.
    const togglePanel = name => {
        const open = !(body.classList.contains('expand-menu') && body.classList.contains(name));
        const contactOpen = open && name === 'contact';

        body.classList.remove(...panels);
        body.classList.toggle('expand-menu', open);
        if (open)
            body.classList.add(name);

        contactLink?.setAttribute('aria-expanded', String(contactOpen));

        // Keep #contact in the address bar while the card is open, so the link can be shared.
        if (contactOpen !== (location.hash === '#contact'))
            history.replaceState(null, '', location.pathname + location.search + (contactOpen ? '#contact' : ''));
    };
    const closeMenu = () => {
        const openPanel = panels.find(name => body.classList.contains(name));
        if (body.classList.contains('expand-menu') && openPanel)
            togglePanel(openPanel);
    };

    for (const name of panels)
        header?.querySelector(`.menuLink.${name}`)?.addEventListener('click', e => {
            e.preventDefault();
            togglePanel(name);
        });

    document.querySelector('.hbm')?.addEventListener('click', () => body.classList.toggle('menu'));
    body.addEventListener('click', e => {
        if (!e.target.closest('header, .btn.aboutProjs, .outside'))
            closeMenu();
    });
    addEventListener('keydown', e => e.key === 'Escape' && closeMenu());

    const openContactFromHash = () => {
        if (location.hash === '#contact' && !body.classList.contains('contact'))
            togglePanel('contact');
    };
    openContactFromHash();
    addEventListener('hashchange', openContactFromHash);

    renderMenuProjects();

    for (const theme of document.querySelectorAll('.themes .theme[data-theme]'))
        theme.addEventListener('click', e => {
            const theme = e.target.dataset.theme;
            if (!theme)
                return;

            document.body.classList.remove('light', 'dark', 'darker');
            document.body.classList.add(theme);

            localStorage.removeItem('theme');
            if (theme !== 'darker')
                localStorage.setItem('theme', theme);
        });

    for (const printTrigger of document.querySelectorAll('[data-action="print"]'))
        printTrigger.addEventListener('click', () => print());
});
