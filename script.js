		// ===== Mobile menu toggle =====
		const menuToggle = document.getElementById('menuToggle');
		const navInner = document.querySelector('.nav-inner');
		const menu = document.querySelector('.menu');
		menuToggle?.addEventListener('click', () => {
			menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
			menu.style.flexDirection = 'column';
			menu.style.position = 'absolute';
			menu.style.top = '70px';
			menu.style.right = '12px';
			menu.style.background = getComputedStyle(document.documentElement).getPropertyValue('--panel');
			menu.style.border = '1px solid var(--panel-strong)';
			menu.style.padding = '8px';
			menu.style.borderRadius = '14px';
			menu.style.boxShadow = 'var(--shadow)';
		});

		// ===== Smooth scroll =====
		document.querySelectorAll('a[href^="#"]').forEach(a => {
			a.addEventListener('click', e => {
				const href = a.getAttribute('href');
				if (href && href.length > 1) {
					e.preventDefault();
					document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
				}
			});
		});

		// ===== Reveal on scroll =====
		const revealEls = document.querySelectorAll('.card');
		const io = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) { entry.target.classList.add('revealed'); io.unobserve(entry.target); }
			});
		}, { threshold: .14 });
		revealEls.forEach(el => io.observe(el));

		// ===== Slider =====
		const slider = document.getElementById('slider');
		const slidesWrap = slider.querySelector('.slides');
		const dots = Array.from(slider.querySelectorAll('.dotbtn'));
		let index = 0;
		const setSlide = (i) => {
			index = i;
			slidesWrap.style.transform = `translateX(-${i * 100}%)`;
			dots.forEach((d, di) => d.classList.toggle('active', di === i));
		}
		dots.forEach((d, i) => d.addEventListener('click', () => setSlide(i)));
		setSlide(0);
		setInterval(() => setSlide((index + 1) % dots.length), 5000);

		// ===== Theme toggle (light/dark) =====
		const themeToggle = document.getElementById('themeToggle');
		const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
		const saved = localStorage.getItem('theme');
		const setTheme = (mode) => {
			document.body.classList.toggle('light', mode === 'light');
			themeToggle.setAttribute('aria-pressed', mode === 'light');
		}
		setTheme(saved || (prefersLight ? 'light' : 'dark'));
		themeToggle.addEventListener('click', () => {
			const current = document.body.classList.contains('light') ? 'light' : 'dark';
			const next = current === 'light' ? 'dark' : 'light';
			localStorage.setItem('theme', next);
			setTheme(next);
		});

		// ===== Simple form validation =====
		const form = document.getElementById('contactForm');
		const msg = document.getElementById('formMsg');
		form.addEventListener('submit', (e) => {
			e.preventDefault();
			const data = new FormData(form);
			const name = (data.get('name') || '').toString().trim();
			const email = (data.get('email') || '').toString().trim();
			const message = (data.get('message') || '').toString().trim();
			if (!name || !email || !message) {
				msg.textContent = 'Lütfen tüm alanları doldurun.';
				return;
			}
			const validEmail = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(email);
			if (!validEmail) { msg.textContent = 'Geçerli bir e‑posta girin.'; return; }
			msg.textContent = 'Teşekkürler! Mesajın kaydedildi (demo).';
			form.reset();
		});

		// ===== Year in footer =====
		document.getElementById('year').textContent = new Date().getFullYear();