const meter = document.querySelector('#scrollMeter');
const updateMeter = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (meter) meter.style.width = `${progress}%`;
};
window.addEventListener('scroll', updateMeter, { passive: true });
window.addEventListener('resize', updateMeter);
updateMeter();

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => io.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.code-panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    tabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
    panels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.panel === target);
    });
  });
});
