(() => {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const hero = document.querySelector(".hero");
  if (!hero) return;

  function loadScript(source) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = source;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }

  let libraries;
  window.loadSiteMotion = () => {
    if (!motion.matches) return Promise.resolve(false);
    libraries ??= Promise.all([
      loadScript("assets/js/gsap.min.js"),
      loadScript("assets/js/ScrollTrigger.min.js"),
    ])
      .then(() => {
        if (!window.gsap || !window.ScrollTrigger) return false;
        window.gsap.registerPlugin(window.ScrollTrigger);
        return true;
      })
      .catch(() => false);
    return libraries;
  };

  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(async ({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        if (!(await window.loadSiteMotion()) || !motion.matches) return;
        if (target.classList.contains("authority")) {
          const count = target.querySelector("[data-review-count]");
          const total = Number(window.SITE.avaliacoes.total);
          const value = { current: Math.max(0, total - 9) };
          window.gsap.to(value, {
            current: total,
            duration: 0.45,
            snap: "current",
            ease: "power1.out",
            onUpdate: () => {
              count.textContent = value.current;
            },
          });
        } else {
          window.gsap.from(target, {
            y: 10,
            duration: 0.48,
            ease: "power2.out",
            clearProps: "transform",
          });
        }
      });
    },
    { threshold: 0.1 },
  );

  if (motion.matches) {
    document
      .querySelectorAll("[data-reveal], .authority")
      .forEach((element) => {
        if (!element.closest("[hidden]")) observer.observe(element);
      });
  }

  addEventListener(
    "scroll",
    async () => {
      if (!(await window.loadSiteMotion()) || !motion.matches) return;
      window.gsap
        .matchMedia()
        .add("(prefers-reduced-motion: no-preference)", () => {
          window.gsap.to(".hero-photo img", {
            yPercent: 3,
            scale: 1.04,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        });
    },
    { once: true, passive: true },
  );
})();
