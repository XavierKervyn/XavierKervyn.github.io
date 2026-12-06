/*
 * "Earlier events (15)", "Earlier talks (2)": the number is counted from the rows inside each folded section,
 * so adding or removing a row is enough; the title never has to be edited. Every row (<tr>) counts as one.
 */
(function () {
	[].slice.call(document.querySelectorAll('details.more-rows')).forEach(function (d) {
		var summary = d.querySelector('summary');
		if (!summary) return;
		var n = d.querySelectorAll('tr').length;
		summary.textContent = summary.textContent.replace(/\s*\(\d+\)\s*$/, '').trim() + ' (' + n + ')';
	});
})();
