/* ═══════════════════════════════════════════════════════════════════════
   script.js — terminal-native editorial portfolio
   Static HTML/CSS/JS, no frameworks. All motion respects prefers-reduced-motion.
   ═══════════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── Boot Overlay (once per session, skippable, 700ms) ───────────────
    const bootOverlay = document.getElementById('boot-overlay');
    const alreadyBooted = Boolean(sessionStorage.getItem('booted'));
    let typingDelay = 150;
    let bootTimer = null;

    function handleBootKey() {
        dismissBoot();
    }

    function dismissBoot() {
        if (!bootOverlay || bootOverlay.classList.contains('boot-done')) return;
        clearTimeout(bootTimer);
        document.removeEventListener('keydown', handleBootKey);
        bootOverlay.classList.add('boot-done');
        setTimeout(() => bootOverlay.remove(), 450);
    }

    if (bootOverlay) {
        if (alreadyBooted || prefersReduced) {
            bootOverlay.remove();
        } else {
            sessionStorage.setItem('booted', '1');
            typingDelay = 850;
            bootTimer = setTimeout(dismissBoot, 700);
            bootOverlay.addEventListener('click', dismissBoot);
            document.addEventListener('keydown', handleBootKey);
        }
    }

    // ── Theme Toggle ──────────────────────────────────────────────────
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const html = document.documentElement;
            const current = html.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
        });
    }

    // ── Typing Effect ─────────────────────────────────────────────────
    const typingTarget = document.getElementById('typing-target');
    if (typingTarget) {
        const textToType = 'Backend & Systems · Open to SWE / SDE Roles';
        let charIndex = 0;

        if (prefersReduced) {
            typingTarget.textContent = textToType;
        } else {
            function typeNext() {
                if (charIndex < textToType.length) {
                    typingTarget.textContent += textToType.charAt(charIndex++);
                    setTimeout(typeNext, 42);
                }
            }
            setTimeout(typeNext, typingDelay);
        }
    }

    // ── Scroll Reveal ─────────────────────────────────────────────────
    function revealElement(el) {
        el.classList.add('is-visible');
        setTimeout(() => el.classList.add('reveal-settled'), 950);
    }

    if (!prefersReduced) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    revealElement(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

        document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    } else {
        document.querySelectorAll('.reveal').forEach(el => {
            el.classList.add('is-visible', 'reveal-settled');
        });
    }

    // ── Count-Up Animation (single rAF function with cancellation) ────
    const activeAnimations = new WeakMap();

    function animateCountUp(el, targetValue, duration = 1200, explicitStart = null) {
        if (activeAnimations.has(el)) {
            cancelAnimationFrame(activeAnimations.get(el));
        }

        const parsedCurrent = parseInt(el.textContent, 10);
        const startValue = explicitStart !== null
            ? explicitStart
            : (Number.isFinite(parsedCurrent) ? parsedCurrent : 0);

        if (startValue === targetValue) {
            el.textContent = targetValue;
            return;
        }

        const startTime = performance.now();

        function easeOutCubic(t) {
            return 1 - Math.pow(1 - t, 3);
        }

        function step(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutCubic(progress);
            const current = Math.round(startValue + (targetValue - startValue) * eased);

            el.textContent = current;

            if (progress < 1) {
                activeAnimations.set(el, requestAnimationFrame(step));
            } else {
                el.textContent = targetValue;
                activeAnimations.delete(el);
            }
        }

        activeAnimations.set(el, requestAnimationFrame(step));
    }

    const countUpObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'), 10);
                el.dataset.counted = '1';

                if (target && !prefersReduced) {
                    animateCountUp(el, target, 1200, 0);
                } else if (target) {
                    el.textContent = target;
                }
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.4 });

    document.querySelectorAll('.rating-number').forEach(el => countUpObserver.observe(el));

    // ── Deterministic Scroll-Spy & Statusline ─────────────────────────
    const statusSection = document.getElementById('statusline-section');
    const statusScroll = document.getElementById('statusline-scroll');
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const railLinks = Array.from(document.querySelectorAll('.rail-link'));
    let scrollTicking = false;

    function updateStatusAndRail() {
        scrollTicking = false;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 0;

        if (statusScroll) {
            statusScroll.textContent = percent + '%';
        }

        // Determine active section based on viewport trigger line
        let activeId = sections[0]?.id || 'hero';
        const atBottom = docHeight > 0 && scrollTop >= docHeight - 24;

        if (atBottom && sections.length > 0) {
            activeId = sections[sections.length - 1].id;
        } else {
            const probeY = scrollTop + window.innerHeight * 0.35;
            for (const sec of sections) {
                if (sec.offsetTop <= probeY) {
                    activeId = sec.id;
                }
            }
        }

        if (statusSection) {
            statusSection.textContent = activeId;
        }

        railLinks.forEach(link => {
            link.classList.toggle('is-active', link.getAttribute('data-section') === activeId);
        });
    }

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(updateStatusAndRail);
        }
    }, { passive: true });
    window.addEventListener('resize', () => {
        updateStatusAndRail();
        if (window.innerWidth > 768) closeMobileMenu(false);
    }, { passive: true });
    updateStatusAndRail();

    // ── Mobile Menu ───────────────────────────────────────────────────
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuClose = document.getElementById('mobile-menu-close');

    function getFocusableElements(container) {
        return Array.from(container.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ));
    }

    function trapFocus(container, e) {
        if (e.key !== 'Tab') return;
        const focusable = getFocusableElements(container);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!container.contains(document.activeElement)) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
            return;
        }
        if (e.shiftKey) {
            if (document.activeElement === first) {
                e.preventDefault();
                last.focus();
            }
        } else {
            if (document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    }

    function openMobileMenu() {
        if (!mobileMenu) return;
        mobileMenu.classList.add('is-open');
        mobileMenu.setAttribute('aria-hidden', 'false');
        mobileMenu.removeAttribute('inert');
        if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        if (mobileMenuClose) mobileMenuClose.focus();
        mobileMenu._trapHandler = (e) => trapFocus(mobileMenu, e);
        mobileMenu.addEventListener('keydown', mobileMenu._trapHandler);
    }

    function closeMobileMenu(restoreFocus = false) {
        if (!mobileMenu || !mobileMenu.classList.contains('is-open')) return;
        mobileMenu.classList.remove('is-open');
        mobileMenu.setAttribute('aria-hidden', 'true');
        mobileMenu.setAttribute('inert', '');
        if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        if (mobileMenu._trapHandler) {
            mobileMenu.removeEventListener('keydown', mobileMenu._trapHandler);
        }
        if (restoreFocus && mobileMenuBtn) mobileMenuBtn.focus();
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
    if (mobileMenuClose) mobileMenuClose.addEventListener('click', () => closeMobileMenu(true));

    if (statusSection) {
        statusSection.addEventListener('click', () => {
            if (window.innerWidth <= 768) openMobileMenu();
        });
    }

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => closeMobileMenu(false));
    });

    // ── Project Filter Tabs ───────────────────────────────────────────
    const filterBtns = document.querySelectorAll('.filter-btn');
    const compactCards = document.querySelectorAll('.compact-card');
    const showAllBtn = document.getElementById('show-all-projects');
    let allProjectsShown = false;

    function syncShowAllBtn(isVisible) {
        if (!showAllBtn) return;
        showAllBtn.hidden = !isVisible;
        showAllBtn.classList.toggle('is-expanded', allProjectsShown);
        showAllBtn.setAttribute('aria-expanded', allProjectsShown ? 'true' : 'false');
        const label = showAllBtn.querySelector('.toggle-projects-label');
        if (label) {
            label.textContent = allProjectsShown ? 'Show fewer projects' : 'Show all 17 projects';
        }
    }

    function applyDefaultVisibility() {
        compactCards.forEach(card => {
            const visible = allProjectsShown || card.hasAttribute('data-default-visible');
            card.classList.toggle('is-hidden', !visible);
            if (visible) revealElement(card);
        });
    }

    function applyFilter(filter) {
        filterBtns.forEach(b => {
            const active = b.getAttribute('data-filter') === filter;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        if (filter !== 'all') {
            syncShowAllBtn(false);
            compactCards.forEach(card => {
                const match = card.getAttribute('data-category') === filter;
                card.classList.toggle('is-hidden', !match);
                if (match) revealElement(card);
            });
        } else {
            syncShowAllBtn(true);
            applyDefaultVisibility();
        }
    }

    // Apply default visibility on init
    syncShowAllBtn(true);
    applyDefaultVisibility();

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            applyFilter(btn.getAttribute('data-filter'));
        });
    });

    if (showAllBtn) {
        showAllBtn.addEventListener('click', () => {
            allProjectsShown = !allProjectsShown;
            syncShowAllBtn(true);
            applyDefaultVisibility();
        });
    }

    // ── Command Palette (Ctrl+K or /) ─────────────────────────────────
    const cmdPalette = document.getElementById('cmd-palette');
    const cmdInput = document.getElementById('cmd-input');
    const cmdResults = document.getElementById('cmd-results');
    const cmdTrigger = document.getElementById('cmd-trigger');
    let lastFocusedBeforeCmd = null;

    function jumpToSection(selector) {
        const el = document.querySelector(selector);
        if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }

    function jumpToProject(selector) {
        const el = document.querySelector(selector);
        if (!el) return;

        if (el.classList.contains('compact-card') && el.classList.contains('is-hidden')) {
            if (!el.hasAttribute('data-default-visible')) {
                allProjectsShown = true;
            }
            applyFilter('all');
        }
        revealElement(el);

        const details = el.querySelector('details');
        if (details) details.open = true;

        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
        el.classList.add('is-highlighted');
        setTimeout(() => el.classList.remove('is-highlighted'), 1400);
    }

    // ── Auto-generate project commands from DOM ───────────────────────
    const categoryLabels = {
        systems: 'Systems',
        algorithms: 'Algorithms',
        apps: 'Apps',
        ml: 'ML',
        ai: 'AI',
    };

    const commands = [
        { label: 'Home', hint: '00 Section', action: () => jumpToSection('#hero') },
        { label: 'Work', hint: '01 Section', action: () => jumpToSection('#work') },
        { label: 'Open Source', hint: '02 Section', action: () => jumpToSection('#open-source') },
        { label: 'Experience', hint: '03 Section', action: () => jumpToSection('#experience') },
        { label: 'Wins', hint: '04 Section', action: () => jumpToSection('#wins') },
        { label: 'Profiles', hint: '05 Section', action: () => jumpToSection('#profiles') },
        { label: 'Skills', hint: '06 Section', action: () => jumpToSection('#skills') },
        { label: 'Contact', hint: '07 Section', action: () => jumpToSection('#contact') },
        { label: 'Resume', hint: 'PDF', action: () => window.open('assets/resume.pdf', '_blank', 'noopener,noreferrer') },
        { label: 'Toggle Theme', hint: 'Dark / Light', action: () => themeToggle && themeToggle.click() },
    ];

    // Dynamically generate project entries from #work article[id]
    document.querySelectorAll('#work article[id]').forEach(article => {
        const id = article.id;
        const heading = article.querySelector('h3');
        const label = heading ? (heading.textContent || '').replace(/\s+/g, ' ').trim() : id;
        const isFeatured = article.classList.contains('featured-card');

        let hint = '';
        let keywords = '';

        if (isFeatured) {
            const monoStack = article.querySelector('.mono-stack')?.textContent.replace(/\s+/g, ' ').trim() || '';
            const primaryStack = monoStack.split('•')[0]?.trim() || '';
            hint = primaryStack ? `Featured · ${primaryStack}` : 'Featured';
            keywords = monoStack;
        } else {
            const rawCat = (article.getAttribute('data-category') || '').toLowerCase();
            const catLabel = categoryLabels[rawCat] || (rawCat ? rawCat.charAt(0).toUpperCase() + rawCat.slice(1) : 'Project');
            const tags = Array.from(article.querySelectorAll('.tech-tags span'))
                .map(s => s.textContent.trim())
                .filter(Boolean);
            hint = tags[0] ? `${catLabel} · ${tags[0]}` : catLabel;
            keywords = tags.join(' ');
        }

        commands.push({
            label,
            hint,
            keywords,
            action: () => jumpToProject('#' + id),
        });
    });

    function escapeHtml(str) {
        return String(str).replace(/[&<>"']/g, ch => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
        }[ch]));
    }

    let selectedIndex = 0;
    let filteredCommands = [...commands];

    function openCmdPalette() {
        if (!cmdPalette) return;
        lastFocusedBeforeCmd = document.activeElement;
        cmdPalette.classList.add('is-open');
        cmdPalette.setAttribute('aria-hidden', 'false');
        cmdPalette.removeAttribute('inert');
        if (cmdInput) {
            cmdInput.value = '';
            cmdInput.setAttribute('aria-expanded', 'true');
            cmdInput.focus();
        }
        renderResults('');
        // Add focus trap
        cmdPalette._trapHandler = (e) => trapFocus(cmdPalette, e);
        cmdPalette.addEventListener('keydown', cmdPalette._trapHandler);
    }

    function closeCmdPalette(restoreFocus = false) {
        if (!cmdPalette || !cmdPalette.classList.contains('is-open')) return;
        cmdPalette.classList.remove('is-open');
        cmdPalette.setAttribute('aria-hidden', 'true');
        cmdPalette.setAttribute('inert', '');
        if (cmdInput) {
            cmdInput.setAttribute('aria-expanded', 'false');
            cmdInput.setAttribute('aria-activedescendant', '');
        }
        if (cmdPalette._trapHandler) {
            cmdPalette.removeEventListener('keydown', cmdPalette._trapHandler);
        }
        if (restoreFocus && lastFocusedBeforeCmd instanceof HTMLElement) {
            lastFocusedBeforeCmd.focus();
        }
    }

    function renderResults(query) {
        if (!cmdResults) return;
        const q = query.toLowerCase().trim();
        filteredCommands = q
            ? commands.filter(c =>
                c.label.toLowerCase().includes(q) ||
                c.hint.toLowerCase().includes(q) ||
                (c.keywords && c.keywords.toLowerCase().includes(q))
            )
            : [...commands];

        selectedIndex = 0;
        if (filteredCommands.length === 0) {
            cmdResults.innerHTML = '<li role="option" aria-disabled="true"><span>No matches</span><span class="cmd-hint">ESC</span></li>';
            if (cmdInput) cmdInput.setAttribute('aria-activedescendant', '');
            return;
        }

        cmdResults.innerHTML = filteredCommands.map((cmd, i) =>
            `<li role="option" id="cmd-opt-${i}" data-index="${i}" aria-selected="${i === 0}" class="${i === 0 ? 'is-selected' : ''}">
                <span>${escapeHtml(cmd.label)}</span>
                <span class="cmd-hint">${escapeHtml(cmd.hint)}</span>
            </li>`
        ).join('');

        if (cmdInput) cmdInput.setAttribute('aria-activedescendant', 'cmd-opt-0');
    }

    function updateSelected() {
        if (!cmdResults) return;
        cmdResults.querySelectorAll('li').forEach((li, i) => {
            const active = i === selectedIndex;
            li.classList.toggle('is-selected', active);
            li.setAttribute('aria-selected', active ? 'true' : 'false');
            if (active) li.scrollIntoView({ block: 'nearest' });
        });
        if (cmdInput) cmdInput.setAttribute('aria-activedescendant', `cmd-opt-${selectedIndex}`);
    }

    function executeSelected() {
        if (filteredCommands[selectedIndex]) {
            const action = filteredCommands[selectedIndex].action;
            closeCmdPalette(false);
            action();
        }
    }

    if (cmdTrigger) {
        cmdTrigger.addEventListener('click', openCmdPalette);
    }

    if (cmdInput) {
        cmdInput.addEventListener('input', () => renderResults(cmdInput.value));

        cmdInput.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (filteredCommands.length > 0) {
                    selectedIndex = Math.min(selectedIndex + 1, filteredCommands.length - 1);
                    updateSelected();
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (filteredCommands.length > 0) {
                    selectedIndex = Math.max(selectedIndex - 1, 0);
                    updateSelected();
                }
            } else if (e.key === 'Enter') {
                e.preventDefault();
                executeSelected();
            }
        });
    }

    if (cmdResults) {
        cmdResults.addEventListener('click', (e) => {
            const li = e.target.closest('li[data-index]');
            if (li) {
                selectedIndex = parseInt(li.getAttribute('data-index'), 10);
                executeSelected();
            }
        });
    }

    if (cmdPalette) {
        cmdPalette.addEventListener('click', (e) => {
            if (e.target === cmdPalette) closeCmdPalette(true);
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileMenu(true);
            closeCmdPalette(true);
            return;
        }

        const activeTag = document.activeElement?.tagName || '';
        const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag);

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (cmdPalette && cmdPalette.classList.contains('is-open')) {
                closeCmdPalette(true);
            } else {
                openCmdPalette();
            }
        } else if (e.key === '/' && !isTyping) {
            e.preventDefault();
            openCmdPalette();
        }
    });

    // ── Copy Email ────────────────────────────────────────────────────
    const copyBtn = document.getElementById('copy-email');
    if (copyBtn) {
        const copyLabel = copyBtn.querySelector('.copy-label');
        let copyTimer = null;

        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.getAttribute('data-email');
            try {
                await navigator.clipboard.writeText(email);
            } catch {
                const ta = document.createElement('textarea');
                ta.value = email;
                ta.setAttribute('readonly', '');
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }

            copyBtn.classList.add('copied');
            if (copyLabel) copyLabel.textContent = 'Copied';
            clearTimeout(copyTimer);
            copyTimer = setTimeout(() => {
                copyBtn.classList.remove('copied');
                if (copyLabel) copyLabel.textContent = 'Copy';
            }, 1600);
        });
    }

    // ══════════════════════════════════════════════════════════════════
    // Real-time Ratings
    // ══════════════════════════════════════════════════════════════════

    // Single source of truth for fallback ratings
    const FALLBACK = {
        codechef:   { rating: 1616, stars: 3 },
        codeforces: { rating: 1243, rank: 'Pupil', color: '#22c55e' },
    };

    const CF_RANK_COLORS = {
        'newbie':                    '#808080',
        'pupil':                     '#22c55e',
        'specialist':                '#06b6d4',
        'expert':                    '#3b82f6',
        'candidate master':          '#c084fc',
        'master':                    '#f97316',
        'international master':      '#f97316',
        'grandmaster':               '#ef4444',
        'international grandmaster': '#ef4444',
        'legendary grandmaster':     '#ef4444',
    };

    function cfRankColor(rank) {
        return CF_RANK_COLORS[rank.toLowerCase()] ?? FALLBACK.codeforces.color;
    }

    function cfRankTitle(rank) {
        return rank.replace(/\b\w/g, c => c.toUpperCase());
    }

    function getCodechefStars(rating) {
        if      (rating >= 2500) return 7;
        else if (rating >= 2200) return 6;
        else if (rating >= 2000) return 5;
        else if (rating >= 1800) return 4;
        else if (rating >= 1600) return 3;
        else if (rating >= 1400) return 2;
        else                     return 1;
    }

    function updateRating(el, newValue) {
        if (!el) return;
        const numericValue = Number(newValue);
        if (!Number.isFinite(numericValue)) return;
        // Prevent re-animation if the value hasn't changed
        if (parseInt(el.getAttribute('data-target'), 10) === numericValue) return;
        el.setAttribute('data-target', numericValue);
        if (el.dataset.counted === '1' && !prefersReduced) {
            animateCountUp(el, numericValue, 900);
        } else {
            el.textContent = numericValue;
        }
    }

    async function fetchWithTimeout(url, timeoutMs = 5000) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        try {
            return await fetch(url, { cache: 'no-store', signal: controller.signal });
        } finally {
            clearTimeout(timer);
        }
    }

    function markLoaded(el) {
        el?.closest('.profile-card')?.classList.add('data-loaded');
    }

    // ── Fetch CodeChef (primary + allorigins proxy fallback) ──────────
    async function fetchCodechef() {
        const handle  = 'codev_aryan';
        const primary = `https://codechef-api.vercel.app/${handle}`;
        const proxied = `https://api.allorigins.win/raw?url=${encodeURIComponent(primary)}`;
        const ratingEl = document.getElementById('codechef-rating');

        for (const url of [primary, proxied]) {
            try {
                const res = await fetchWithTimeout(url, 5000);
                if (!res.ok) continue;

                const data = await res.json();
                const rating =
                    data.highestRating ??
                    data.currentRating ??
                    data.rating ??
                    null;

                if (!rating) continue;

                const stars = getCodechefStars(Number(rating));
                updateRating(ratingEl, rating);

                const starsEl = document.getElementById('codechef-stars');
                if (starsEl) starsEl.textContent = `${stars}-Star`;

                markLoaded(ratingEl);
                return;
            } catch {
                // Try next endpoint
            }
        }

        markLoaded(ratingEl);
    }

    // ── Fetch Codeforces ──────────────────────────────────────────────
    async function fetchCodeforces() {
        const ratingEl = document.getElementById('codeforces-rating');
        try {
            const res = await fetchWithTimeout(
                'https://codeforces.com/api/user.info?handles=codev-aryan',
                5000
            );
            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const data = await res.json();
            if (data.status !== 'OK') throw new Error('Non-OK status');

            const user   = data.result[0];
            const rating = user.maxRating ?? FALLBACK.codeforces.rating;
            const rank   = user.maxRank   ?? FALLBACK.codeforces.rank;

            updateRating(ratingEl, rating);

            const rankEl = document.getElementById('codeforces-rank');
            const dot = document.getElementById('codeforces-dot');
            if (dot) dot.style.backgroundColor = cfRankColor(rank);

            if (rankEl) {
                rankEl.textContent = '';
                if (dot) rankEl.appendChild(dot);
                rankEl.appendChild(document.createTextNode(' ' + cfRankTitle(rank)));
            }
        } catch {
            // Fallback values stay visible
        } finally {
            markLoaded(ratingEl);
        }
    }

    // Initialize static profile cards as loaded
    document.querySelectorAll('.profile-card').forEach(card => {
        const ratingEl = card.querySelector('.rating-number');
        if (!ratingEl || !ratingEl.id) {
            card.classList.add('data-loaded');
        }
    });

    fetchCodechef();
    fetchCodeforces();

    // ── Visit Counter (GoatCounter) ───────────────────────────────────
    async function showVisitCount() {
        const tracker = document.querySelector('script[data-goatcounter]');
        const visitsEl = document.getElementById('statusline-visits');
        if (!tracker || !visitsEl) return;

        const url = tracker.dataset.goatcounter.replace(/\/count$/, '/counter/TOTAL.json');
        try {
            const res = await fetchWithTimeout(url);
            if (!res.ok) return;
            const { count } = await res.json();
            visitsEl.textContent = `${count} visits`;
            visitsEl.hidden = false;
        } catch {
            // Counter stays hidden if blocked or unavailable
        }
    }

    showVisitCount();
});
// Keep the footer year current
document.querySelector('#footer p').textContent = `© ${new Date().getFullYear()} Aryan Mehta.`