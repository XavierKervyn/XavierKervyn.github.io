/*
 * Home page: the mountain picture on the left drifts upwards as you scroll down, from the top of the picture
 * at the top of the page to its bottom at the end of the page. Off on narrow screens and for reduced motion.
 */
(function () {
	var side = document.querySelector('.side');
	if (!side) return;
	var img = side.querySelector('img');
	var wide = window.matchMedia('(min-width: 900px)');
	var still = window.matchMedia('(prefers-reduced-motion: reduce)');
	var queued = false;

	function update() {
		queued = false;
		var max = document.documentElement.scrollHeight - window.innerHeight;
		if (!wide.matches || still.matches || max <= 0) {
			img.style.transform = '';
			return;
		}
		var p = Math.min(1, Math.max(0, window.scrollY / max));
		var travel = img.offsetHeight - side.clientHeight;
		img.style.transform = 'translate3d(0,' + (-p * travel).toFixed(1) + 'px,0)';
	}

	function queue() {
		if (!queued) { queued = true; requestAnimationFrame(update); }
	}

	window.addEventListener('scroll', queue, { passive: true });
	window.addEventListener('resize', queue);
	window.addEventListener('load', queue);
	update();
})();
