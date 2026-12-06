/*
 * Notes & resources: one entry per line. To add a resource, copy a line and edit it.
 *   t: title        by: author(s)        n: short comment
 *   u: single link  l: several links as [["label","url"], ...]
 *   f: field(s)     c: topic(s), the first one is the group it is listed under
 *   v: level(s)     k: type (book | notes | video | exercises | website)
 *   lang: shown only when the resource is not in English
 * Filter labels are defined first; ids used in f/c/v/k must exist there.
 */
window.NOTES = {
	fields: [["mathematics", "Mathematics"], ["physics", "Physics"]],
	topics: [
		["analysis", "Analysis & calculus"],
		["stat", "Statistical physics"],
		["em", "Electrodynamics"],
		["qm", "Quantum mechanics"],
		["particle", "Particle & nuclear"],
		["qft", "Quantum field theory"],
		["gr", "General relativity"],
		["sym", "Symmetries & geometry"],
		["susy", "Supersymmetry"],
		["strings", "String theory"],
		["amp", "Amplitudes & twistors"],
		["general", "General"]
	],
	levels: [["undergraduate", "Undergraduate"], ["graduate", "Graduate"], ["research", "Research"]],
	types: [["book", "Book"], ["notes", "Lecture notes"], ["video", "Video"], ["exercises", "Exercises"], ["website", "Website"]],

	items: [
		// ---- Analysis & calculus
		{ t: "Analyse – recueil d’exercices et aide-mémoire", by: "Jacques Douchet", n: "Hundreds of exercises to practise differential calculus and analysis.", l: [["Vol. 1", "https://www.epflpress.org/produit/346/9782880748920/analyse-volume-1"], ["Vol. 2", "https://www.epflpress.org/product/347/9782880745707/analyse-volume-2"]], f: ["mathematics"], c: ["analysis"], v: ["undergraduate"], k: "exercises", lang: "French" },
		{ t: "Maths on YouTube", n: "Integration, differential equations, etc.", l: [["3Blue1Brown", "https://www.youtube.com/channel/UCYO_jab_esuFRV4b17AJtAw"], ["Mathemaniac", "https://www.youtube.com/channel/UCrlZs71h3mTR45FgQNINfrg"], ["Mathologer", "https://www.youtube.com/channel/UC1_uAIS3r8Vu6JjXWvastJg"], ["Michael Penn", "https://www.youtube.com/channel/UC6jM0RFkr4eSkzT5Gx0HOAw"], ["Mu Prime Maths", "https://www.youtube.com/channel/UCo8T0D8my1Hz5KoHCRYOAnQ"], ["Numberphile", "https://www.youtube.com/user/numberphile"], ["blackpenredpen", "https://www.youtube.com/@blackpenredpen"]], f: ["mathematics"], c: ["analysis"], v: ["undergraduate"], k: "video" },

		// ---- Statistical physics
		{ t: "Statistical Physics (2nd ed.)", by: "Huang", n: "The first chapters are quite clear.", u: "https://www.wiley.com/en-us/Statistical+Mechanics%2C+2nd+Edition-p-9780471815181", f: ["physics"], c: ["stat"], v: ["undergraduate"], k: "book" },
		{ t: "Statistical Physics lecture notes (ETH, HS14)", by: "Manfred Sigrist", n: "The notes of the course I took.", u: "https://edu.itp.phys.ethz.ch/hs14/StatPhys/", f: ["physics"], c: ["stat"], v: ["undergraduate"], k: "notes" },
		{ t: "Statistical Physics", by: "David Tong", n: "Can’t but recommend.", u: "http://www.damtp.cam.ac.uk/user/tong/statphys.html", f: ["physics"], c: ["stat"], v: ["undergraduate"], k: "notes" },
		{ t: "Statistical Field Theory", by: "David Tong", n: "Definitely graduate level.", u: "https://www.damtp.cam.ac.uk/user/tong/sft.html", f: ["physics"], c: ["stat"], v: ["graduate"], k: "notes" },

		// ---- Electrodynamics
		{ t: "Introduction to Electrodynamics", by: "Griffiths", n: "The perfect introduction at an undergraduate level.", u: "https://www.cambridge.org/highereducation/books/introduction-to-electrodynamics/3AB220820DBB628E5A43D52C4B011ED4", f: ["physics"], c: ["em"], v: ["undergraduate"], k: "book" },
		{ t: "Modern Electrodynamics", by: "Zangwill", n: "My personal favourite: very complete, with lots of exercises.", u: "https://www.cambridge.org/highereducation/books/modern-electrodynamics/E5448C70CBF3651B2056F28EBF859AE9", f: ["physics"], c: ["em"], v: ["undergraduate"], k: "book" },

		// ---- Quantum mechanics
		{ t: "Quantum Mechanics and Path Integrals", by: "Feynman", n: "On the path-integral approach to quantum mechanics.", u: "https://books.google.com/books/about/Quantum_Mechanics_and_Path_Integrals.html?id=JkMuDAAAQBAJ", f: ["physics"], c: ["qm"], v: ["undergraduate"], k: "book" },
		{ t: "Introduction to Quantum Mechanics", by: "Griffiths", n: "For a first contact with QM, I would rather recommend this Hamiltonian approach.", u: "https://www.cambridge.org/highereducation/books/introduction-to-quantum-mechanics/990799CA07A83FC5312402AF6860311E", f: ["physics"], c: ["qm"], v: ["undergraduate"], k: "book" },
		{ t: "Representation Theory and Quantum Mechanics", by: "Noah Miller", n: "Very well written.", u: "https://scholar.harvard.edu/files/noahmiller/files/representation_theory_and_quantum_mechanics.pdf", f: ["physics"], c: ["qm", "sym"], v: ["undergraduate"], k: "notes" },
		{ t: "Quantum Theory, Groups and Representations", by: "Woit", n: "A good book on the use of group theory in QM.", u: "https://link.springer.com/book/10.1007/978-3-319-64612-1", f: ["physics"], c: ["qm", "sym"], v: ["undergraduate"], k: "book" },
		{ t: "Understanding Quantum Mechanical Systems with Spherical Symmetry via Representations of Lie Groups", by: "Greif", u: "https://math.nd.edu/assets/275276/greg_greif.pdf", f: ["physics"], c: ["qm", "sym"], v: ["undergraduate"], k: "notes" },
		{ t: "Problems and Solutions in Quantum Mechanics", by: "Tamvakis", n: "To practise before the exam.", u: "https://www.cambridge.org/core/books/problems-and-solutions-in-quantum-mechanics/4519352E4095A3738328214F3F27C571", f: ["physics"], c: ["qm"], v: ["undergraduate"], k: "exercises" },

		// ---- Particle & nuclear physics
		{ t: "The Basis of Nuclear and Particle Physics", by: "Belyaev & Ross", n: "A classic introductory textbook.", u: "https://link.springer.com/book/10.1007/978-3-030-80116-8", f: ["physics"], c: ["particle"], v: ["undergraduate"], k: "book" },
		{ t: "Techniques for Nuclear and Particle Physics Experiments", by: "W. R. Leo", n: "A classic introductory textbook.", u: "https://link.springer.com/book/10.1007/978-3-642-57920-2", f: ["physics"], c: ["particle"], v: ["undergraduate"], k: "book" },
		{ t: "Particle Physics (4th ed.)", by: "Martin & Shaw", n: "A classic introductory textbook.", u: "https://www.wiley.com/en-us/Particle+Physics%2C+4th+Edition-p-9781118911907", f: ["physics"], c: ["particle"], v: ["undergraduate"], k: "book" },
		{ t: "Problems and Solutions of Atomic, Nuclear and Particle Physics", by: "Yung-Kuo Lim", n: "To practise.", u: "https://www.worldscientific.com/worldscibooks/10.1142/4139#t=aboutBook", f: ["physics"], c: ["particle"], v: ["undergraduate"], k: "exercises" },

		// ---- Quantum field theory
		{ t: "Quantum Field Theory and the Standard Model", by: "Matt Schwartz", n: "My favourite. Easier to read than Weinberg.", u: "https://indico.ihep.ac.cn/event/11134/attachments/3783/4308/QFT-Schwartz.pdf", f: ["physics"], c: ["qft"], v: ["graduate"], k: "book" },
		{ t: "Quantum Field Theory", by: "David Tong", n: "Used for the first part of the course in Cambridge. Canonical quantization only.", u: "https://www.damtp.cam.ac.uk/user/tong/qft.html", f: ["physics"], c: ["qft"], v: ["graduate"], k: "notes" },
		{ t: "Quantum Field Theory (TUM)", by: "Beneke; Weiler", n: "Notes of the course I took at TUM: based on Weinberg, with a focus on path-integral techniques; the best introduction to renormalization I have seen. The typed script of Prof. Weiler follows Beneke closely. The exercises are very good too.", l: [["Beneke’s notes", "https://users.ph.nat.tum.de/ga49yar/23ws-qft/"], ["Weiler’s script", "https://www.ph.nat.tum.de/t75/teaching/ws19-quantum-field-theory-tum-and-tmp/"]], f: ["physics"], c: ["qft"], v: ["graduate"], k: "notes" },
		{ t: "Gauge Theory", by: "David Tong", n: "A very complete set of notes, with additional but useful details. Also worth a look for supersymmetry.", u: "http://www.damtp.cam.ac.uk/user/tong/gaugetheory.html", f: ["physics"], c: ["qft", "susy"], v: ["graduate"], k: "notes" },
		{ t: "Quantum Field Theory, A Modern Perspective", by: "Nair", n: "Also discusses strongly coupled theories.", u: "https://link.springer.com/book/10.1007/b106781", f: ["physics"], c: ["qft"], v: ["graduate"], k: "book" },
		{ t: "Advanced Quantum Field Theory (TUM)", by: "Tancredi", u: "https://www.ph.nat.tum.de/ttpmath/teaching/ss-2025/", f: ["physics"], c: ["qft"], v: ["graduate"], k: "notes" },

		// ---- General relativity
		{ t: "Spacetime and Geometry", by: "Carroll", n: "Easy to read, a good introduction.", u: "https://www.cambridge.org/highereducation/books/spacetime-and-geometry/38EDABF9E2BADCE6FBCF2B22DC12BFFE", f: ["physics"], c: ["gr"], v: ["graduate"], k: "book" },
		{ t: "Part III General Relativity", by: "Harvey Reall", n: "Lecture notes used when I was in Cambridge.", u: "https://www.damtp.cam.ac.uk/user/hsr1000/lecturenotes_2012.pdf", f: ["physics"], c: ["gr"], v: ["graduate"], k: "notes" },
		{ t: "Black holes", by: "Townsend; Reall", n: "The follow-up notes on black holes. Both excellent.", l: [["Townsend", "https://arxiv.org/abs/gr-qc/9707012"], ["Reall", "https://www.damtp.cam.ac.uk/user/hsr1000/black_holes_lectures_2016.pdf"]], f: ["physics"], c: ["gr"], v: ["graduate"], k: "notes" },
		{ t: "Advanced Lectures on General Relativity", by: "Compère & Fiorucci", n: "Covers topics that are not usually discussed elsewhere.", u: "https://arxiv.org/abs/1801.07064", f: ["physics"], c: ["gr"], v: ["graduate"], k: "notes" },
		{ t: "Gravitation", by: "Misner, Thorne & Wheeler", n: "The good old introduction to GR.", u: "http://xdel.ru/downloads/lgbooks/Misner%20C.W.%2C%20Thorne%20K.S.%2C%20Wheeler%20J.A.%20Gravitation%20%28Freeman%2C%201973%29%28K%29%28T%29%281304s%29_PGr_.pdf", f: ["physics"], c: ["gr"], v: ["graduate"], k: "book" },

		// ---- Symmetries & geometry
		{ t: "Lie Groups, Lie Algebras and Representations", by: "Hall", n: "The reference textbook.", u: "https://link.springer.com/book/10.1007/978-3-319-13467-3", f: ["mathematics", "physics"], c: ["sym"], v: ["graduate"], k: "book" },
		{ t: "Introduction to Lie Algebras and Representation Theory", by: "Humphreys", n: "Slightly easier to read.", u: "https://link.springer.com/book/10.1007/978-1-4612-6398-2", f: ["mathematics"], c: ["sym"], v: ["graduate"], k: "book" },
		{ t: "Lie Groups and Lie Algebras for Physicists", by: "Ashok Das", n: "Lacks some maths but is fairly intuitive.", u: "https://www.worldscientific.com/worldscibooks/10.1142/9169", f: ["physics"], c: ["sym"], v: ["graduate"], k: "book" },
		{ t: "Symmetries, Fields and Particles", by: "Ian Lim", n: "Based on the course I had in Cambridge (Prof. Dorey).", u: "https://lim.physics.ucdavis.edu/teaching/files/sfp-notes-partiii.pdf", f: ["physics"], c: ["sym"], v: ["graduate"], k: "notes" },
		{ t: "Symmetries, Lie Algebras and Representations: a Graduate Course for Physicists", by: "Fuchs & Schweigert", u: "https://www.cambridge.org/0521541190", f: ["mathematics", "physics"], c: ["sym"], v: ["graduate"], k: "book" },
		{ t: "The Geometrical Anatomy of Theoretical Physics", by: "Schüller", n: "Excellent lectures.", u: "https://www.fau.tv/course/id/242.html", f: ["mathematics", "physics"], c: ["sym", "gr"], v: ["graduate"], k: "video" },

		// ---- Supersymmetry
		{ t: "Supersymmetry and Duality", by: "David Tong", n: "Prof. Tong was my lecturer in Cambridge.", u: "http://www.damtp.cam.ac.uk/user/tong/susy.html", f: ["physics"], c: ["susy"], v: ["graduate"], k: "notes" },
		{ t: "Introduction to Supersymmetry", by: "Müller-Kirsten", n: "I used it a few times to check calculations: most are done in great detail, where other authors would skip the steps.", u: "https://www.worldscientific.com/worldscibooks/10.1142/7594#t=aboutBook", f: ["physics"], c: ["susy"], v: ["graduate"], k: "book" },
		{ t: "Lecture notes on supersymmetry", by: "Bertolini", n: "A must!", u: "https://www.sissa.it/tpp/phdsection/OnlineResources/6/susycourse.pdf", f: ["physics"], c: ["susy"], v: ["graduate"], k: "notes" },

		// ---- String theory
		{ t: "String Theory", by: "David Tong", n: "The notes I used in Cambridge. A great introduction to bosonic strings.", u: "https://www.damtp.cam.ac.uk/user/tong/string.html", f: ["physics"], c: ["strings"], v: ["graduate"], k: "notes" },
		{ t: "Basic Concepts of String Theory", by: "Blumenhagen, Lüst & Theisen", n: "My favourite.", u: "https://link.springer.com/book/10.1007/978-3-642-29497-6", f: ["physics"], c: ["strings"], v: ["graduate"], k: "book" },
		{ t: "String Theory and M-Theory", by: "Becker, Becker & Schwarz", n: "Easy to read.", u: "https://nucleares.unam.mx/~alberto/apuntes/bbs.pdf", f: ["physics"], c: ["strings"], v: ["graduate"], k: "book" },
		{ t: "String Theory Wiki", n: "Plenty of reviews, resources, conferences, etc.", u: "https://www.stringwiki.org/wiki/String_Theory_Wiki", f: ["physics"], c: ["strings"], v: ["graduate", "research"], k: "website" },

		// ---- Amplitudes & twistors
		{ t: "Lectures on Twistor Theory", by: "Adamo", n: "A very good place to start with twistors.", u: "https://arxiv.org/abs/1712.02196", f: ["physics"], c: ["amp"], v: ["graduate"], k: "notes" },
		{ t: "Surfaceology lectures (Amplitudes 2025)", by: "Song He", n: "Positive geometry and surfaceology.", l: [["#1", "https://www.youtube.com/watch?v=F7HH4-oGVT8&t=7s"], ["#2", "https://youtu.be/-v5ckicoFrk"], ["#3", "https://youtu.be/BGoM8hBMPZ0"]], f: ["physics"], c: ["amp"], v: ["research"], k: "video" },

		// ---- General websites
		{ t: "ITP Lecture Archive", n: "Archives of the Institute for Theoretical Physics at ETH Zürich.", u: "http://edu.itp.phys.ethz.ch/", f: ["physics"], c: ["general"], v: ["undergraduate", "graduate"], k: "website" },
		{ t: "MIT OpenCourseWare", n: "Archives of the lectures at MIT. Quite time-consuming though.", u: "https://ocw.mit.edu/", f: ["mathematics", "physics"], c: ["general"], v: ["undergraduate", "graduate"], k: "website" },
		{ t: "David Tong’s teaching page", n: "University of Cambridge. Aka the god of teaching.", u: "http://www.damtp.cam.ac.uk/user/tong/teaching.html", f: ["physics"], c: ["general"], v: ["undergraduate", "graduate"], k: "website" },
		{ t: "Archimedeans resources", n: "The Cambridge University Mathematical Society.", u: "https://www.archim.org.uk/resources/", f: ["mathematics"], c: ["general"], v: ["undergraduate"], k: "website" },
		{ t: "Part III example sheets", n: "Archives of Part III in Applied Mathematics, University of Cambridge.", u: "http://www.damtp.cam.ac.uk/user/examples/indexP3.html", f: ["mathematics", "physics"], c: ["general"], v: ["graduate"], k: "website" },
		{ t: "Mathematical Tripos example sheets", n: "Archives of the undergraduate curriculum at Cambridge.", u: "http://www.damtp.cam.ac.uk/user/examples/", f: ["mathematics"], c: ["general"], v: ["undergraduate"], k: "website" },
		{ t: "Perimeter Institute online courses", u: "https://perimeterinstitute.ca/online-courses", f: ["physics"], c: ["general"], v: ["graduate"], k: "website" }
	]
};
