// Motion 2 (signature): price bars grow to their length once, when they first enter the viewport.
// Without JS or with reduced motion the bars are drawn at full length (see the component CSS).
const groups = document.querySelectorAll<HTMLElement>("[data-grow]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  groups.forEach((g) => g.classList.add("is-in"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }
  }, { rootMargin: "0px 0px -15% 0px", threshold: 0.2 });
  groups.forEach((g) => io.observe(g));
}
