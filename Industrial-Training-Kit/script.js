// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', function () {
	const navToggle = document.querySelector('.nav-toggle');
	const navbar = document.querySelector('.navbar');
	const navLinks = document.querySelector('.nav-links');
	const searchBar = document.querySelector('.search-bar');

	if (!navToggle || !navbar) return;

	navToggle.addEventListener('click', function (e) {
		const opened = navbar.classList.toggle('open');
		navToggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
	});

	// Close menu when clicking outside on small screens
	document.addEventListener('click', function (e) {
		if (window.innerWidth > 768) return;
		if (!navbar.classList.contains('open')) return;
		const isClickInside = navbar.contains(e.target);
		if (!isClickInside) {
			navbar.classList.remove('open');
			navToggle.setAttribute('aria-expanded', 'false');
		}
	});

	// Close on resize to larger screens
	window.addEventListener('resize', function () {
		if (window.innerWidth > 768) {
			navbar.classList.remove('open');
			navToggle.setAttribute('aria-expanded', 'false');
		}
	});
});