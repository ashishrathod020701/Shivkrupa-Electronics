const CONFIG = {
    PHONE_NUMBER: '+91-9860310070',
    WHATSAPP_NUMBER: '919860310070',
    GOOGLE_MAPS_URL: 'https://maps.app.goo.gl/R2PFDkmEwiHj4iuz5'
};

const SERVICE_CATALOG = [
    { name: 'LED / LCD TV Repair', icon: '📺', description: 'Diagnosis and repair for picture, sound, power, backlight and other TV faults.', time: 'Typical repair: same day to 2 days' },
    { name: 'Mobile Repair', icon: '📱', description: 'Reliable troubleshooting and repairs for common smartphone problems.', time: 'Typical repair: same day' },
    { name: 'Display Replacement', icon: '🖥️', description: 'Screen and display replacement for supported phones and devices.', time: 'Typical repair: same day, subject to part availability' },
    { name: 'Electronics Repair', icon: '🔧', description: 'Repair support for a range of household and personal electronic devices.', time: 'Typical repair: 1–3 days' },
    { name: 'Remote Sales', icon: '🎛️', description: 'Ask us about compatible replacement remotes for your television and devices.', time: 'Availability confirmed on enquiry' }
];

const TV_SERVICE_CONFIG = {
    checkup: {
        name: 'TV Check Up',
        shortDescription: 'Get your TV inspected by our technician at your home.',
        description: 'A technician visits your home to inspect the TV, identify the likely issue, and explain possible next steps.',
        icon: '📺',
        heading: 'TV CHECK UP – HOME SERVICE',
        includeList: ['Technician home visit', 'TV inspection', 'Basic fault diagnosis', 'Possible issue identification', 'Repair options explained'],
        homeVisitInfo: 'We will confirm your preferred appointment time on WhatsApp. The visit is not confirmed until our team replies.',
        charges: [{ label: 'TV Check Up / Inspection', price: '₹299' }],
        timeSlots: ['10:00 AM – 11:00 AM', '11:00 AM – 12:00 PM', '12:00 PM – 01:00 PM', '02:00 PM – 03:00 PM', '03:00 PM – 04:00 PM', '04:00 PM – 05:00 PM', '05:00 PM – 06:00 PM', '06:00 PM – 07:00 PM'],
        tvSizes: ['32 inch', '43 inch', '50 inch', '55 inch', '65 inch', '75 inch', 'Other']
    },
    installation: {
        name: 'TV Installation',
        shortDescription: 'Professional and safe TV installation at your home.',
        description: 'Get help with TV placement, wall mounting or stand installation, cable connection and basic setup.',
        icon: '🛠️',
        heading: 'TV INSTALLATION – HOME SERVICE',
        includeList: ['Wall mounting or stand installation', 'TV placement and bracket check', 'Cable connection and power setup', 'Device and port safety check', 'Basic setup guidance'],
        homeVisitInfo: 'Our technician will confirm the installation requirements and preferred visit time before the appointment.',
        charges: [{ label: '32–43 inch', price: '₹499' }, { label: '50–55 inch', price: '₹699' }, { label: '65 inch and above', price: '₹999' }],
        timeSlots: ['10:00 AM – 11:00 AM', '11:00 AM – 12:00 PM', '12:00 PM – 01:00 PM', '02:00 PM – 03:00 PM', '03:00 PM – 04:00 PM', '04:00 PM – 05:00 PM', '05:00 PM – 06:00 PM', '06:00 PM – 07:00 PM'],
        tvSizes: ['32 inch', '43 inch', '50 inch', '55 inch', '65 inch', '75 inch', 'Other']
    },
    uninstallation: {
        name: 'TV Uninstallation',
        shortDescription: 'Safe and hassle-free TV removal service.',
        description: 'Careful TV removal from a wall or stand, with safe disconnection and handling of fittings.',
        icon: '🧰',
        heading: 'TV UNINSTALLATION – HOME SERVICE',
        includeList: ['Safe TV removal from wall or stand', 'Careful disconnection of power and cable', 'Careful handling of fittings and accessories', 'Cleanup after removal', 'Removal guidance and support'],
        homeVisitInfo: 'Our technician will confirm your preferred visit time and any specific requirements before the appointment.',
        charges: [{ label: 'TV Uninstallation', price: '₹399' }],
        timeSlots: ['10:00 AM – 11:00 AM', '11:00 AM – 12:00 PM', '12:00 PM – 01:00 PM', '02:00 PM – 03:00 PM', '03:00 PM – 04:00 PM', '04:00 PM – 05:00 PM', '05:00 PM – 06:00 PM', '06:00 PM – 07:00 PM'],
        tvSizes: ['32 inch', '43 inch', '50 inch', '55 inch', '65 inch', '75 inch', 'Other']
    }
};

function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) element.textContent = message;
}

function getSelectedService() {
    const key = new URLSearchParams(window.location.search).get('service') || 'checkup';
    return TV_SERVICE_CONFIG[key] || TV_SERVICE_CONFIG.checkup;
}

function renderServiceCards() {
    const homeContainer = document.getElementById('homeServiceCards');
    const servicePageContainer = document.getElementById('serviceCardsList');
    const catalogCards = SERVICE_CATALOG.map((service) => `
        <article class="service-card fade-in">
            <span class="service-icon" aria-hidden="true">${service.icon}</span>
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <p class="service-time">${service.time}</p>
            <a class="btn btn-small" href="services.html#repair-request">Request this service</a>
        </article>
    `).join('');
    if (homeContainer) homeContainer.innerHTML = catalogCards;
    if (servicePageContainer) {
        servicePageContainer.innerHTML = SERVICE_CATALOG.map((service) => `
            <article class="service-card-full fade-in">
                <span class="service-card-icon" aria-hidden="true">${service.icon}</span>
                <h2>${service.name}</h2>
                <p>${service.description}</p>
                <p><strong>${service.time}</strong></p>
                <a class="btn btn-small" href="#repair-request">Request a repair</a>
            </article>
        `).join('');
    }
}

function renderServiceDetailPage() {
    const container = document.getElementById('serviceDetailContent');
    if (!container) return;
    const service = getSelectedService();
    const chargeRows = service.charges.map((item) => `<tr><td>${item.label}</td><td class="price-cell">${item.price}</td></tr>`).join('');
    container.innerHTML = `
        <section class="service-detail-section">
            <div class="service-detail-shell">
                <article class="service-detail-card">
                    <div class="service-detail-header"><a href="services.html" class="btn btn-light">← Back to Services</a></div>
                    <div class="service-detail-body">
                        <div class="service-visual" aria-hidden="true"><span class="service-visual-badge">${service.icon}</span></div>
                        <div class="service-content">
                            <span class="service-section-label">Home service</span>
                            <h1>${service.heading}</h1>
                            <p class="service-description">${service.description}</p>
                            <h2>What is included</h2>
                            <ul class="service-feature-list">${service.includeList.map((item) => `<li>${item}</li>`).join('')}</ul>
                            <div class="service-info-box"><h3>Home visit information</h3><p>${service.homeVisitInfo}</p></div>
                            <div class="service-charge-card"><h3>Service charges</h3>
                                <table class="service-charge-table"><thead><tr><th>Service</th><th>Charge</th></tr></thead><tbody>${chargeRows}</tbody></table>
                            </div>
                            <p class="service-note">Charges may vary depending on location and actual service requirements. Final charges are confirmed with you before proceeding.</p>
                            <a href="book-home-visit.html?service=${encodeURIComponent(new URLSearchParams(location.search).get('service') || 'checkup')}" class="btn btn-secondary">Book Home Visit</a>
                        </div>
                    </div>
                </article>
            </div>
        </section>`;
}

function setupNavigation() {
    const button = document.getElementById('hamburger');
    const menu = document.getElementById('navMenu');
    if (!button || !menu) return;

    const closeMenu = () => {
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', 'Open navigation menu');
        menu.classList.remove('active');
    };
    button.addEventListener('click', () => {
        const expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!expanded));
        button.setAttribute('aria-label', expanded ? 'Open navigation menu' : 'Close navigation menu');
        menu.classList.toggle('active', !expanded);
    });
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu();
            button.focus();
        }
    });
    document.addEventListener('click', (event) => {
        if (!button.contains(event.target) && !menu.contains(event.target)) closeMenu();
    });
}

function setupRepairForm() {
    const form = document.getElementById('repairForm');
    if (!form) return;
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const fields = new FormData(form);
        const phone = String(fields.get('phone') || '').trim();
        const phoneDigits = phone.replace(/\D/g, '');
        showError('repairFormMessage', '');
        showError('repairPhoneError', '');

        if (!form.reportValidity()) return;
        if (phoneDigits.length < 10 || phoneDigits.length > 13) {
            showError('repairPhoneError', 'Enter a valid phone number with 10 to 13 digits.');
            document.getElementById('phoneNumber').focus();
            return;
        }
        const details = [
            'Hello Shivkrupa Mobile & Electronics,',
            '',
            'I would like to request a repair.',
            `Name: ${String(fields.get('name')).trim()}`,
            `Phone: ${phone}`,
            `Device type: ${String(fields.get('deviceType')).trim()}`,
            `Brand / model: ${String(fields.get('brandModel')).trim()}`,
            `Issue: ${String(fields.get('issue')).trim()}`,
            `Preferred time: ${String(fields.get('preferredTime')).trim()}`
        ].join('\n');
        window.location.href = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(details)}`;
    });
}

function setupOpeningHours() {
    const output = document.getElementById('openingStatus');
    if (!output) return;
    const update = () => {
        const parts = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
        }).formatToParts(new Date());
        const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
        const minutes = Number(values.hour) * 60 + Number(values.minute);
        // EDIT: Keep this schedule aligned with the hours shown in contact.html and the LocalBusiness schema.
        const isOpen = values.weekday === 'Sun'
            ? minutes >= 660 && minutes < 1020
            : minutes >= 600 && minutes < 1200;
        output.textContent = isOpen ? 'Open now' : 'Closed now';
        output.classList.toggle('is-open', isOpen);
        output.classList.toggle('is-closed', !isOpen);
    };
    update();
    window.setInterval(update, 60000);
}

function setupConfiguredLinks() {
    document.querySelectorAll('[data-phone]').forEach((element) => {
        element.href = `tel:${CONFIG.PHONE_NUMBER}`;
    });
    document.querySelectorAll('[data-maps]').forEach((element) => {
        element.href = CONFIG.GOOGLE_MAPS_URL;
    });
}

function setupBookingPage() {
    const form = document.getElementById('bookingForm');
    if (!form) return;
    const service = getSelectedService();
    const selectedService = document.getElementById('selectedService');
    const tvSize = document.getElementById('tvSize');
    const selectedTime = document.getElementById('selectedTime');
    const slots = document.getElementById('timeSlotsContainer');
    const summary = document.getElementById('bookingSummary');
    const summaryList = document.getElementById('bookingSummaryList');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const localDate = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;

    if (selectedService) selectedService.value = service.name;
    const badge = document.getElementById('bookingServiceBadge');
    if (badge) badge.textContent = service.name;
    if (tvSize) tvSize.innerHTML = ['<option value="">Select TV Size</option>', ...service.tvSizes.map((size) => `<option value="${size}">${size}</option>`)].join('');
    const dateInput = document.getElementById('preferredDate');
    if (dateInput) dateInput.min = localDate;
    if (slots && selectedTime) {
        slots.innerHTML = service.timeSlots.map((slot) => `<button type="button" class="time-slot-btn" data-time="${slot}">${slot}</button>`).join('');
        slots.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => {
            slots.querySelectorAll('button').forEach((item) => item.classList.remove('selected'));
            button.classList.add('selected');
            selectedTime.value = button.dataset.time;
            showError('timeError', '');
        }));
    }
    const clearErrors = () => ['nameError', 'phoneError', 'addressError', 'dateError', 'timeError'].forEach((id) => showError(id, ''));
    const getValues = () => ({
        service: selectedService ? selectedService.value : service.name,
        tvSize: tvSize ? tvSize.value : '',
        name: document.getElementById('customerName').value.trim(),
        phone: document.getElementById('mobileNumber').value.trim(),
        address: document.getElementById('fullAddress').value.trim(),
        date: dateInput.value,
        time: selectedTime ? selectedTime.value : '',
        problem: document.getElementById('problemMessage').value.trim()
    });
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        clearErrors();
        const values = getValues();
        let valid = true;
        if (values.name.length < 2) { showError('nameError', 'Please enter your name.'); valid = false; }
        const phoneDigits = values.phone.replace(/\D/g, '').length;
        if (phoneDigits < 10 || phoneDigits > 13) { showError('phoneError', 'Please enter a valid phone number.'); valid = false; }
        if (!values.address) { showError('addressError', 'Please enter your full address.'); valid = false; }
        if (!values.date || values.date < localDate) { showError('dateError', 'Please select a future date.'); valid = false; }
        if (!values.time) { showError('timeError', 'Please select a preferred time.'); valid = false; }
        if (!valid) return;
        const formattedDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${values.date}T00:00:00`));
        const summaryValues = [
            ['Service', values.service],
            ['TV Size', values.tvSize || 'Not specified'],
            ['Date', formattedDate],
            ['Time', values.time],
            ['Name', values.name]
        ];
        summaryList.replaceChildren(...summaryValues.map(([label, value]) => {
            const item = document.createElement('li');
            const title = document.createElement('strong');
            title.textContent = `${label}: `;
            item.append(title, document.createTextNode(value));
            return item;
        }));
        summary.classList.add('visible');
        summary.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    document.getElementById('confirmBookingButton')?.addEventListener('click', () => {
        const values = getValues();
        const message = [
            'Hello Shivkrupa Mobile & Electronics,', '', 'I want to book a home visit.',
            `Service: ${values.service}`, `TV Size: ${values.tvSize || 'Not specified'}`,
            `Preferred Date: ${values.date}`, `Preferred Time: ${values.time}`,
            `Customer Name: ${values.name}`, `Mobile Number: ${values.phone}`,
            `Address: ${values.address}`, `Problem / Message: ${values.problem || 'Not provided'}`
        ].join('\n');
        window.location.href = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    });
    document.getElementById('editBookingButton')?.addEventListener('click', () => {
        summary.classList.remove('visible');
        document.getElementById('customerName').focus();
    });
}

function setupAnimations() {
    const targets = document.querySelectorAll('.service-card, .service-card-full, .feature-card, .stat-card, .contact-card, .review-card, .info-card');
    if (!('IntersectionObserver' in window)) {
        targets.forEach((target) => target.classList.add('is-visible'));
        return;
    }
    document.body.classList.add('js-ready');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    targets.forEach((target) => {
        target.classList.add('fade-in');
        observer.observe(target);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    renderServiceCards();
    renderServiceDetailPage();
    setupRepairForm();
    setupOpeningHours();
    setupConfiguredLinks();
    setupBookingPage();
    setupAnimations();
});
