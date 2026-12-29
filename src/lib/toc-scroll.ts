export function observeReadingSection(
  ids: string[],
  select: (id: string) => void,
) {
  const headings = ids
    .map((id) => document.getElementById(id))
    .filter((heading) => heading !== null);
  if (headings.length === 0) return () => {};
  const fromEnd = [...headings].reverse();

  let frame = 0;
  let hash = "";
  let pinned = false;
  let reachedAnchor = false;

  function update() {
    frame = 0;
    const root = document.scrollingElement ?? document.documentElement;
    const top = root.scrollTop;
    const max = root.scrollHeight - root.clientHeight;
    const end = max > 2 && max - top <= 2;
    const line = root.clientHeight * 0.25;
    if (hash !== location.hash) {
      hash = location.hash;
      pinned = Boolean(hash);
      reachedAnchor = false;
    }
    const anchored = headings.find(
      (heading) =>
        hash === `#${heading.id}` ||
        hash === `#${encodeURIComponent(heading.id)}`,
    );
    const offset = anchored
      ? Number.parseFloat(getComputedStyle(anchored).scrollMarginTop) || 0
      : 0;
    const anchorTop = anchored
      ? Math.max(
          0,
          Math.min(max, top + anchored.getBoundingClientRect().top - offset),
        )
      : undefined;
    const atAnchor = anchorTop !== undefined && Math.abs(top - anchorTop) <= 2;
    if (atAnchor) reachedAnchor = true;
    else if (reachedAnchor) pinned = false;

    const current =
      pinned && atAnchor
        ? anchored
        : end
          ? headings.at(-1)
          : (fromEnd.find(
              (heading) => heading.getBoundingClientRect().top <= line,
            ) ?? headings[0]);

    if (current) select(current.id);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);
  const resize = new ResizeObserver(schedule);
  resize.observe(document.body);
  schedule();

  return () => {
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("hashchange", schedule);
    resize.disconnect();
    cancelAnimationFrame(frame);
  };
}
