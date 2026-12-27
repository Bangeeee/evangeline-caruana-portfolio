const header = document.querySelector("header");
addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), {
  passive: true,
});
if ("IntersectionObserver" in window) {
  const show = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          show.unobserve(e.target);
        }
      }),
    { threshold: 0.1 },
  );
  document.querySelectorAll(".reveal").forEach((el) => show.observe(el));
  const links = document.querySelectorAll("nav .links a");
  const spy = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting)
          links.forEach((a) => a.classList.toggle("active", a.hash === "#" + e.target.id));
      }),
    { rootMargin: "-40% 0px -55% 0px" },
  );
  document.querySelectorAll("main section").forEach((el) => spy.observe(el));
}
