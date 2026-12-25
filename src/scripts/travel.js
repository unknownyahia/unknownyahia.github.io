/*
 * From one page to the next, a project's name and its small dial travel to their new place.
 * This says which ones: only what the visitor can see. A browser that cannot do it just changes the page.
 * It stands in the head of every page, because it has to be ready before the page is drawn for the first time.
 */
(() => {
  const project = (url) => /\/projects\/([a-z]+)\//.exec(url ?? '')?.[1];
  const seen = (el) => {
    if (!el) return false;
    const { top, bottom } = el.getBoundingClientRect();
    return bottom > 0 && top < innerHeight;
  };
  const mark = (transition, marks) => {
    const own = document.querySelectorAll('[data-travels]');
    for (const el of own) el.style.viewTransitionName = 'none';
    const moving = marks.filter(([el]) => seen(el));
    for (const [el, name] of moving) el.style.viewTransitionName = name;
    transition.finished.finally(() => {
      for (const el of own) el.style.viewTransitionName = '';
      for (const [el] of moving) el.style.viewTransitionName = '';
    });
  };
  const here = () => project(location.href);
  const nameOf = (id) => document.querySelector(`[data-name="${id}"]`);
  const dialOf = (id) => document.querySelector(`[data-dial="${id}"]`);

  // Leaving: the name of the project that comes next, and on the way home the dial of this one.
  addEventListener('pageswap', ({ viewTransition, activation }) => {
    if (!viewTransition || !activation) return;
    const next = project(activation.entry?.url);
    mark(viewTransition, next ? [[nameOf(next), 'name'], [dialOf(next), 'dial']] : [[nameOf(here()), 'name'], [dialOf(here()), 'dial']]);
  });

  // Arriving: the same two, where they are now.
  addEventListener('pagereveal', ({ viewTransition }) => {
    if (!viewTransition) return;
    const id = here() ?? project(window.navigation?.activation?.from?.url);
    mark(viewTransition, id ? [[nameOf(id), 'name'], [dialOf(id), 'dial']] : []);
  });
})();
