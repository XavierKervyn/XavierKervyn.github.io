/* Notes & resources: filter chips, search box, grouped list. Data lives in resources-data.js. */
(function () {
	var D = window.NOTES;
	var root = document.getElementById('notes');
	if (!D || !root) return;

	var GROUPS = ['field', 'topic', 'level', 'type'];
	var TITLES = { field: 'Field', topic: 'Topic', level: 'Level', type: 'Type' };
	var OPTS = { field: D.fields, topic: D.topics, level: D.levels, type: D.types };
	var LABEL = {};
	GROUPS.forEach(function (g) {
		LABEL[g] = {};
		OPTS[g].forEach(function (o) { LABEL[g][o[0]] = o[1]; });
	});

	var state = { field: [], topic: [], level: [], type: [], q: '' };

	function el(tag, cls, text) {
		var e = document.createElement(tag);
		if (cls) e.className = cls;
		if (text !== undefined) e.textContent = text;
		return e;
	}

	/* the four attributes an entry is filtered on, always as arrays */
	function attrs(item, g) {
		var v = { field: item.f, topic: item.c, level: item.v, type: [item.k] }[g];
		return v || [];
	}

	function blob(item) {
		var labels = (item.l || []).map(function (x) { return x[0]; }).join(' ');
		var topics = (item.c || []).map(function (c) { return LABEL.topic[c]; }).join(' ');
		return [item.t, item.by, item.n, labels, topics].join(' ').toLowerCase();
	}
	D.items.forEach(function (item) { item._blob = blob(item); });

	function matches(item) {
		for (var i = 0; i < GROUPS.length; i++) {
			var g = GROUPS[i], sel = state[g];
			if (!sel.length) continue;
			var have = attrs(item, g);
			if (!sel.some(function (s) { return have.indexOf(s) !== -1; })) return false;
		}
		var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
		return terms.every(function (t) { return item._blob.indexOf(t) !== -1; });
	}

	/* ---- state <-> URL hash, so a filtered view can be linked ---- */
	function readHash() {
		var p = new URLSearchParams(location.hash.replace(/^#/, ''));
		GROUPS.forEach(function (g) {
			var valid = OPTS[g].map(function (o) { return o[0]; });
			state[g] = (p.get(g) || '').split(',').filter(function (x) { return valid.indexOf(x) !== -1; });
		});
		state.q = p.get('q') || '';
	}
	function writeHash() {
		var p = new URLSearchParams();
		GROUPS.forEach(function (g) { if (state[g].length) p.set(g, state[g].join(',')); });
		if (state.q) p.set('q', state.q);
		var s = p.toString();
		history.replaceState(null, '', s ? '#' + s : location.pathname + location.search);
	}

	/* ---- build the filter panel ---- */
	var panel = el('div', 'filters');
	panel.setAttribute('role', 'group');
	panel.setAttribute('aria-label', 'Filter resources');
	var chipButtons = {};

	GROUPS.forEach(function (g) {
		var row = el('div', 'frow');
		row.appendChild(el('span', '', TITLES[g]));
		var chips = el('div', 'chips');
		chipButtons[g] = {};
		OPTS[g].forEach(function (o) {
			var b = el('button', 'chip', o[1]);
			b.type = 'button';
			b.setAttribute('aria-pressed', 'false');
			b.addEventListener('click', function () {
				var i = state[g].indexOf(o[0]);
				if (i === -1) state[g].push(o[0]); else state[g].splice(i, 1);
				update();
			});
			chipButtons[g][o[0]] = b;
			chips.appendChild(b);
		});
		row.appendChild(chips);
		panel.appendChild(row);
	});

	var searchRow = el('div', 'search');
	var input = el('input');
	input.type = 'search';
	input.placeholder = 'Search titles, authors and comments';
	input.setAttribute('aria-label', 'Search resources');
	input.addEventListener('input', function () { state.q = input.value; update(); });
	searchRow.appendChild(input);
	panel.appendChild(searchRow);

	var stat = el('p', 'fstat');
	var count = el('span');
	count.setAttribute('aria-live', 'polite');
	var clear = el('button', 'clear', 'Clear filters');
	clear.type = 'button';
	clear.addEventListener('click', function () {
		GROUPS.forEach(function (g) { state[g] = []; });
		state.q = '';
		input.value = '';
		update();
	});
	stat.appendChild(count);
	stat.appendChild(clear);

	var list = el('div', 'results');
	root.appendChild(panel);
	root.appendChild(stat);
	root.appendChild(list);

	/* ---- render ---- */
	function renderItem(item) {
		var li = el('li', 'res');
		var line = el('span', 'line');
		if (item.u) {
			var a = el('a', '', item.t);
			a.href = item.u;
			line.appendChild(a);
		} else {
			line.appendChild(el('strong', '', item.t));
		}
		if (item.by) line.appendChild(el('span', 'by', ' – ' + item.by));
		if (item.l) {
			line.appendChild(document.createTextNode(' – '));
			item.l.forEach(function (x, i) {
				if (i) line.appendChild(document.createTextNode(' · '));
				var a = el('a', '', x[0]);
				a.href = x[1];
				line.appendChild(a);
			});
		}
		li.appendChild(line);
		if (item.n) li.appendChild(el('span', 'note', item.n));

		var meta = [];
		(item.v || []).forEach(function (v) { meta.push(LABEL.level[v]); });
		meta.push(LABEL.type[item.k]);
		if (item.lang) meta.push(item.lang);
		li.appendChild(el('span', 'meta', meta.join(' · ')));
		return li;
	}

	function render() {
		list.textContent = '';
		var shown = 0;
		D.topics.forEach(function (t) {
			var items = D.items.filter(function (it) { return it.c[0] === t[0] && matches(it); });
			if (!items.length) return;
			shown += items.length;
			var sec = el('section', 'res-group');
			sec.style.marginTop = '0';
			sec.appendChild(el('h3', '', t[1]));
			var ul = el('ul', 'reslist');
			items.forEach(function (it) { ul.appendChild(renderItem(it)); });
			sec.appendChild(ul);
			list.appendChild(sec);
		});
		if (!shown) list.appendChild(el('p', 'empty', 'Nothing matches these filters.'));
		count.textContent = 'Showing ' + shown + ' of ' + D.items.length;
	}

	function update() {
		GROUPS.forEach(function (g) {
			OPTS[g].forEach(function (o) {
				chipButtons[g][o[0]].setAttribute('aria-pressed', String(state[g].indexOf(o[0]) !== -1));
			});
		});
		var active = state.q || GROUPS.some(function (g) { return state[g].length; });
		clear.hidden = !active;
		render();
		writeHash();
	}

	window.addEventListener('hashchange', function () { readHash(); input.value = state.q; update(); });
	readHash();
	input.value = state.q;
	update();
})();
