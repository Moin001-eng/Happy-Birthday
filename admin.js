// Admin Review Panel
class AdminPanel {
    constructor() {
        this.isAdmin = false;
        this.panel = this.createPanel();
        this.mobileKey = this.createMobileKey();
        this.setupEventListeners();
        this.updateMobileKeyVisibility();
    }

    createPanel() {
        const panel = document.createElement('div');
        panel.className = 'admin-panel';
        panel.innerHTML = `
            <div class="admin-content">
                <h3>Admin Review Panel</h3>
                <div class="admin-controls">
                    <button id="adminPreviewPages">Preview All Pages</button>
                    <button id="adminTestCountdown">Test Countdown</button>
                    <button id="adminResetCountdown">Reset Countdown</button>
                    <div class="countdown-test">
                        <input type="number" id="adminSeconds" placeholder="Test seconds" value="10">
                    </div>
                </div>
                <div class="page-links">
                    <a href="index.html">Loading Page</a>
                    <a href="countdown.html">Countdown Page</a>
                    <a href="card.html">Birthday Card</a>
                </div>
            </div>
        `;
        panel.style.display = 'none';
        document.body.appendChild(panel);
        return panel;
    }

    createMobileKey() {
        const btn = document.createElement('button');
        btn.className = 'mobile-admin-key';
        btn.setAttribute('aria-label', 'Open admin panel');
        btn.title = 'Admin';
        btn.innerText = '';
        btn.style.display = 'none';
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.togglePanel();
        });
        document.body.appendChild(btn);
        return btn;
    }

    setupEventListeners() {
        // Secret key combination: Ctrl + Shift + A
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'A') {
                this.togglePanel();
            }
            // Ctrl+Shift+P -> set admin password (one-time, stored as hash in localStorage)
            if (e.ctrlKey && e.shiftKey && e.key === 'P') {
                this.setAdminPassword();
            }
            // Ctrl+Shift+U -> unlock admin key by entering password
            if (e.ctrlKey && e.shiftKey && e.key === 'U') {
                this.promptUnlock();
            }

            // VolumeUp long-press handling: start timer on keydown
            if (e.key === 'VolumeUp') {
                // ignore repeated keydown events
                if (this._volumeHolding) return;
                this._volumeHolding = true;
                this._volumeHoldTimer = setTimeout(async () => {
                    try {
                        const unlocked = localStorage.getItem('mobileAdminUnlocked') === '1';
                        if (unlocked) {
                            this.togglePanel();
                        } else {
                            await this.promptUnlock();
                        }
                    } catch (err) {
                        // ignore
                    }
                    this._volumeHolding = false;
                    this._clearVolumeTimer();
                }, 4000);
            }
        });

        // Clear on keyup (or any other key that indicates release)
        document.addEventListener('keyup', (e) => {
            if (e.key === 'VolumeUp') {
                this._volumeHolding = false;
                this._clearVolumeTimer();
            }
        });

        // Clear timers when page visibility changes
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this._volumeHolding = false;
                this._clearVolumeTimer();
            }
        });

        // Setup button listeners after panel is created
        document.getElementById('adminPreviewPages')?.addEventListener('click', () => this.previewPages());
        document.getElementById('adminTestCountdown')?.addEventListener('click', () => this.testCountdown());
        document.getElementById('adminResetCountdown')?.addEventListener('click', () => this.resetCountdown());
    }

    updateMobileKeyVisibility() {
        try {
            const unlocked = localStorage.getItem('mobileAdminUnlocked') === '1';
            this.mobileKey.style.display = unlocked ? 'flex' : 'none';
        } catch (err) {
            this.mobileKey.style.display = 'none';
        }
    }

    async hashString(str) {
        const enc = new TextEncoder();
        const data = enc.encode(str);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }

    async setAdminPassword() {
        const pass = prompt('Set admin password (will be stored locally as a hash)');
        if (!pass) return;
        const pass2 = prompt('Repeat password');
        if (pass !== pass2) {
            alert('Passwords do not match');
            return;
        }
        const hash = await this.hashString(pass);
        localStorage.setItem('mobileAdminHash', hash);
        localStorage.setItem('mobileAdminUnlocked', '1');
        alert('Admin password set and unlocked for this browser. Use Ctrl+Shift+U to unlock later.');
        this.updateMobileKeyVisibility();
    }

    async promptUnlock() {
        const stored = localStorage.getItem('mobileAdminHash');
        if (!stored) {
            alert('No admin password set. Use Ctrl+Shift+P to set one.');
            return;
        }
        const pass = prompt('Enter admin password');
        if (!pass) return;
        const hash = await this.hashString(pass);
        if (hash === stored) {
            localStorage.setItem('mobileAdminUnlocked', '1');
            alert('Unlocked');
            this.updateMobileKeyVisibility();
        } else {
            alert('Incorrect password');
        }
    }

    _clearVolumeTimer() {
        if (this._volumeHoldTimer) {
            clearTimeout(this._volumeHoldTimer);
            this._volumeHoldTimer = null;
        }
    }

    togglePanel() {
        const currentDisplay = this.panel.style.display;
        this.panel.style.display = currentDisplay === 'none' ? 'block' : 'none';
    }

    previewPages() {
        // Open all pages in new tabs
        window.open('index.html', '_blank');
        window.open('countdown.html', '_blank');
        window.open('card.html', '_blank');
    }

    testCountdown() {
        const seconds = document.getElementById('adminSeconds').value || 10;
        // Set a temporary countdown for testing
        if (window.location.pathname.includes('countdown.html')) {
            const testDate = new Date();
            testDate.setSeconds(testDate.getSeconds() + parseInt(seconds));
            localStorage.setItem('adminTestDate', testDate.toISOString());
            location.reload();
        } else {
            window.open('countdown.html', '_blank');
        }
    }

    resetCountdown() {
        localStorage.removeItem('adminTestDate');
        location.reload();
    }
}

// Initialize admin panel
const adminPanel = new AdminPanel();