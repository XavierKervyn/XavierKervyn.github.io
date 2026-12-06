/* Click a photo to view it large; arrows and Esc work, and so does clicking outside the photo. */
(function () {
	var links = [].slice.call(document.querySelectorAll('.photos a'));
	var dlg = document.getElementById('lb');
	if (!links.length || !dlg || typeof dlg.showModal !== 'function') return;

	var img = dlg.querySelector('img');
	var i = 0;

	function show(n) {
		i = (n + links.length) % links.length;
		img.src = links[i].href;
		img.alt = links[i].querySelector('img').alt;
		if (!dlg.open) dlg.showModal();
		new Image().src = links[(i + 1) % links.length].href;
	}

	links.forEach(function (a, n) {
		a.addEventListener('click', function (e) { e.preventDefault(); show(n); });
	});

	dlg.querySelector('.lb-prev').addEventListener('click', function () { show(i - 1); });
	dlg.querySelector('.lb-next').addEventListener('click', function () { show(i + 1); });
	dlg.querySelector('.lb-x').addEventListener('click', function () { dlg.close(); });
	dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
	document.addEventListener('keydown', function (e) {
		if (!dlg.open) return;
		if (e.key === 'ArrowLeft') show(i - 1);
		if (e.key === 'ArrowRight') show(i + 1);
	});
})();
