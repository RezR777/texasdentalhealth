document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();

    // Load services if services.html
    if (location.pathname.endsWith('dentalservices.html') || location.pathname.endsWith('/services')) {
        fetch('/api/services').then(r => r.json()).then(json => {
            const container = document.querySelector('.services-list');
            if (!container) return;
            json.services.forEach(s => {
                const el = document.createElement('div');
                el.className = 'service';
                el.innerHTML = `<h4>${s.name}</h4><p>${s.summary}</p><p><strong>Price estimate:</strong> ${s.estimate}</p>`;
                container.appendChild(el);
            });
        }).catch(err => {
            console.warn('Failed to load services', err);
        });
    }

    // Contact form submit
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', async (ev) => {
            ev.preventDefault();
            const data = Object.fromEntries(new FormData(form).entries());
            const status = document.getElementById('formStatus');
            status.textContent = 'Sending...';
            try {
                const res = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                const body = await res.json();
                if (!res.ok) {
                    status.textContent = body.error || 'Submission failed';
                } else {
                    status.textContent = 'Thank you — we received your request.';
                    form.reset();
                }
            } catch (e) {
                status.textContent = 'Network error — please call us.';
            }
        });
    }
});
