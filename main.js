// Scroll behaviour for the main page: reveal sections as they come into
// view, mark the nav link for whichever section is in view, and give the
// sticky nav a slightly stronger line once the page has scrolled under it.

(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealTargets = document.querySelectorAll('.reveal');

    if (reduceMotion || !('IntersectionObserver' in window)) {
        revealTargets.forEach((el) => el.classList.add('in'));
    } else {
        const reveal = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    entry.target.classList.add('in');
                    reveal.unobserve(entry.target);
                }
            },
            { threshold: 0.2, rootMargin: '0px 0px -10% 0px' },
        );
        revealTargets.forEach((el) => reveal.observe(el));
    }

    const nav = document.querySelector('.site-nav');
    if (!nav) return;

    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const navLinks = [...nav.querySelectorAll('div > a[href^="#"]')];
    const sections = navLinks
        .map((a) => document.querySelector(a.getAttribute('href')))
        .filter(Boolean);

    if (sections.length && 'IntersectionObserver' in window) {
        const spy = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    const link = navLinks[sections.indexOf(entry.target)];
                    if (link) link.classList.toggle('active', entry.isIntersecting);
                }
            },
            { rootMargin: '-45% 0px -50% 0px' },
        );
        sections.forEach((section) => spy.observe(section));
    }
})();
