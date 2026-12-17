/*
 * Light/dark switch. Without a saved choice the site follows the system setting (see site.css).
 * Clicking the sun/moon button in the header forces light or dark and remembers it in this browser (localStorage).
 * The saved choice is applied right away, in <head>, so the page does not flash the wrong colours.
 */
(function () {
	var root = document.documentElement;
	var dark = window.matchMedia('(prefers-color-scheme: dark)');

	function saved() {
		try { var t = localStorage.getItem('theme'); return t === 'light' || t === 'dark' ? t : null; } catch (e) { return null; }
	}
	function current() {
		return root.getAttribute('data-theme') || (dark.matches ? 'dark' : 'light');
	}

	var t = saved();
	if (t) root.setAttribute('data-theme', t);

	var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
	var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

	document.addEventListener('DOMContentLoaded', function () {
		var nav = document.querySelector('.nav');
		if (!nav) return;
		var btn = document.createElement('button');
		btn.type = 'button';
		btn.className = 'theme-toggle';

		function render() {
			var toDark = current() === 'light';
			btn.innerHTML = toDark ? MOON : SUN;
			btn.setAttribute('aria-label', toDark ? 'Switch to dark mode' : 'Switch to light mode');
			btn.title = toDark ? 'Dark mode' : 'Light mode';
		}

		btn.addEventListener('click', function () {
			var next = current() === 'dark' ? 'light' : 'dark';
			root.setAttribute('data-theme', next);
			try { localStorage.setItem('theme', next); } catch (e) {}
			render();
		});
		(dark.addEventListener ? dark.addEventListener.bind(dark, 'change') : dark.addListener.bind(dark))(render);

		render();
		nav.appendChild(btn);
	});
})();
