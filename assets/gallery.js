/*
 * Justified photo grid. The photos keep their order and are split into rows; each row is scaled so it is
 * exactly as wide as the page, so the whole block is a perfect rectangle with nothing left at the bottom right.
 * The split minimises how far the row heights stray from a target height, and is redone when the window is resized.
 * Without JavaScript the plain multi-column layout from site.css is used instead.
 */
(function () {
	var grid = document.querySelector('.photos');
	if (!grid) return;

	var links = [].slice.call(grid.querySelectorAll('a'));
	var ratio = links.map(function (a) {
		var im = a.querySelector('img');
		return im.getAttribute('width') / im.getAttribute('height');
	});
	var GAP = 12;
	var lastWidth = 0;

	function targetHeight(W) {
		return W >= 1200 ? 300 : W >= 900 ? 260 : W >= 520 ? 210 : 150;
	}

	/* dynamic programming: best[j] = cheapest way to lay out the first j photos in full rows */
	function split(W, H) {
		var n = links.length, best = [0], from = [0];
		for (var j = 1; j <= n; j++) {
			best[j] = Infinity;
			var sum = 0;
			for (var i = j - 1; i >= 0; i--) {
				sum += ratio[i];
				var h = (W - (j - i - 1) * GAP) / sum;
				if (h < H * 0.45 && i < j - 1) break;
				var c = best[i] + (h - H) * (h - H);
				if (c < best[j]) { best[j] = c; from[j] = i; }
			}
		}
		var rows = [];
		for (var k = n; k > 0; k = from[k]) rows.unshift([from[k], k]);
		return rows;
	}

	function layout() {
		var W = grid.clientWidth;
		if (!W) return;
		lastWidth = W;
		var rows = split(W, targetHeight(W));
		var frag = document.createDocumentFragment();

		rows.forEach(function (r) {
			var row = document.createElement('div');
			row.className = 'jrow';
			var sum = 0;
			for (var k = r[0]; k < r[1]; k++) {
				sum += ratio[k];
				links[k].style.flexGrow = ratio[k];
				row.appendChild(links[k]);
			}
			row.style.height = ((W - (r[1] - r[0] - 1) * GAP) / sum).toFixed(2) + 'px';
			frag.appendChild(row);
		});

		grid.textContent = '';
		grid.appendChild(frag);
	}

	grid.classList.add('justified');
	layout();

	if (typeof ResizeObserver === 'function') {
		new ResizeObserver(function () {
			if (Math.abs(grid.clientWidth - lastWidth) > 1) layout();
		}).observe(grid);
	} else {
		window.addEventListener('resize', function () {
			if (Math.abs(grid.clientWidth - lastWidth) > 1) layout();
		});
	}
})();
