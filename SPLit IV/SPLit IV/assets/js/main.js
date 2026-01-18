/* ============================================
   SPLIT - JavaScript Core
   UI Interactions, Form Validation, Data Management
   Authentication & User Management
   ============================================ */

// ============================================
// USER AUTHENTICATION & SESSION MANAGEMENT
// ============================================

class UserManager {
    constructor() {
        this.storageKey = 'split_users';
        this.initMockUsers();
    }

    initMockUsers() {
        if (!localStorage.getItem(this.storageKey)) {
            const mockUsers = [
                {
                    id: 1,
                    type: 'studio',
                    nome: 'Studio Architetture Moderne',
                    partitaIva: '12345678901',
                    citta: 'Milano',
                    email: 'info@studiomilano.it',
                    password: 'password123',
                    descrizione: 'Studio specializzato in restauro e ristrutturazione',
                    tipologie: ['ristrutturazione', 'restauro', 'consulenza'],
                    dataIscrizione: '2025-06-15',
                    telefono: '+39 02 1234567',
                    inserzioniPubblicate: [1, 2]
                },
                {
                    id: 2,
                    type: 'studio',
                    nome: 'Progettazioni Sostenibili',
                    partitaIva: '98765432109',
                    citta: 'Roma',
                    email: 'design@sostenibili.it',
                    password: 'password456',
                    descrizione: 'Progettazione green e sostenibilità edilizia',
                    tipologie: ['progettazione', 'consulenza', 'sostenibilità'],
                    dataIscrizione: '2025-08-20',
                    telefono: '+39 06 9876543',
                    inserzioniPubblicate: []
                },
                {
                    id: 3,
                    type: 'professionista',
                    nome: 'Luca',
                    cognome: 'Rossi',
                    professione: 'Architetto',
                    areaGeografica: 'Lombardia',
                    email: 'luca.rossi@email.it',
                    password: 'password789',
                    competenze: ['progettazione', 'rilievo', 'consulenza'],
                    bio: 'Architetto con 15 anni di esperienza in restauro',
                    disponibilita: 'Disponibile',
                    dataIscrizione: '2025-07-10',
                    telefono: '+39 333 1234567',
                    inserzioniSalvate: [1],
                    candidature: []
                },
                {
                    id: 4,
                    type: 'professionista',
                    nome: 'Anna',
                    cognome: 'Bianchi',
                    professione: 'Ingegnere Strutturale',
                    areaGeografica: 'Piemonte',
                    email: 'anna.bianchi@email.it',
                    password: 'password101',
                    competenze: ['strutture', 'consolidamento', 'consulenza'],
                    bio: 'Ingegnere specializzata in consolidamento strutturale',
                    disponibilita: 'Disponibile',
                    dataIscrizione: '2025-09-05',
                    telefono: '+39 345 9876543',
                    inserzioniSalvate: [2, 3],
                    candidature: []
                }
            ];
            localStorage.setItem(this.storageKey, JSON.stringify(mockUsers));
        }
    }

    getAll() {
        return JSON.parse(localStorage.getItem(this.storageKey)) || [];
    }

    getById(id) {
        return this.getAll().find(u => u.id === id);
    }

    getByEmail(email) {
        return this.getAll().find(u => u.email === email);
    }

    register(userData) {
        const users = this.getAll();
        const id = Math.max(...users.map(u => u.id), 0) + 1;
        const newUser = {
            id,
            ...userData,
            dataIscrizione: new Date().toISOString().split('T')[0],
            inserzioniPubblicate: [],
            inserzioniSalvate: [],
            candidature: []
        };
        users.push(newUser);
        localStorage.setItem(this.storageKey, JSON.stringify(users));
        return newUser;
    }

    update(id, userData) {
        const users = this.getAll();
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            users[index] = { ...users[index], ...userData };
            localStorage.setItem(this.storageKey, JSON.stringify(users));
            return users[index];
        }
        return null;
    }
}

class SessionManager {
    constructor() {
        this.storageKey = 'split_session';
    }

    login(user) {
        const session = {
            userId: user.id,
            userType: user.type,
            email: user.email,
            loginTime: new Date().toISOString()
        };
        localStorage.setItem(this.storageKey, JSON.stringify(session));
        return session;
    }

    logout() {
        localStorage.removeItem(this.storageKey);
    }

    isLoggedIn() {
        return !!localStorage.getItem(this.storageKey);
    }

    getCurrentSession() {
        const session = localStorage.getItem(this.storageKey);
        return session ? JSON.parse(session) : null;
    }

    getCurrentUser() {
        const session = this.getCurrentSession();
        if (!session) return null;
        return userManager.getById(session.userId);
    }

    requireLogin(redirectUrl = 'login.html') {
        if (!this.isLoggedIn()) {
            window.location.href = redirectUrl;
            return false;
        }
        return true;
    }

    requireUserType(userType, redirectUrl = 'login.html') {
        const session = this.getCurrentSession();
        if (!session || session.userType !== userType) {
            window.location.href = redirectUrl;
            return false;
        }
        return true;
    }
}

// ============================================
// MOCK DATABASE (Local Storage)
// ============================================

class ListingManager {
    constructor() {
        this.storageKey = 'split_listings';
        this.initMockData();
    }

    initMockData() {
        if (!localStorage.getItem(this.storageKey)) {
            const mockListings = [
                {
                    id: 1,
                    title: 'Ristrutturazione appartamento Centro',
                    type: 'ristrutturazione',
                    location: 'Milano, Lombardia',
                    description: 'Necessario sopralluogo per valutazione ristrutturazione completa di immobile anni 60',
                    budget: 25000,
                    status: 'aperto',
                    date: '2026-01-18',
                    details: 'Superficie: 120 mq | Stato: da ristrutturare completamente | Piano: 4° | Ascensore presente',
                    contact: 'Marco Rossi',
                    phone: '+39 02 1234567'
                },
                {
                    id: 2,
                    title: 'Consulenza progetto ampliamento',
                    type: 'consulenza',
                    location: 'Torino, Piemonte',
                    description: 'Valutazione fattibilità ampliamento villa residenziale con vincoli paesaggistici',
                    budget: 5000,
                    status: 'aperto',
                    date: '2026-01-17',
                    details: 'Zona vincolata | Proprietari interessati a soluzione moderna | Progetto preliminare disponibile',
                    contact: 'Elena Bianchi',
                    phone: '+39 011 765432'
                },
                {
                    id: 3,
                    title: 'Sopralluogo immobile commerciale',
                    type: 'sopralluogo',
                    location: 'Roma, Lazio',
                    description: 'Valutazione spazio per conversione in uffici open space',
                    budget: 3000,
                    status: 'aperto',
                    date: '2026-01-16',
                    details: 'Metratura: 250 mq | Altezza: 3.5 m | Scarichi e impianti da verificare',
                    contact: 'Paolo Conti',
                    phone: '+39 06 9876543'
                },
                {
                    id: 4,
                    title: 'Rilievo architettonico palazzo storico',
                    type: 'rilievo',
                    location: 'Firenze, Toscana',
                    description: 'Rilievo architettonico e fotogrammetrico per documentazione storica',
                    budget: 8500,
                    status: 'aperto',
                    date: '2026-01-15',
                    details: 'Edificio XVI secolo | Accessi limitati | Sono richieste tecniche non invasive',
                    contact: 'Giovanni De Rosa',
                    phone: '+39 055 234567'
                },
                {
                    id: 5,
                    title: 'Progettazione interni ufficio modern',
                    type: 'progettazione',
                    location: 'Bologna, Emilia-Romagna',
                    description: 'Progettazione completa spazi uffici con focus sostenibilità',
                    budget: 12000,
                    status: 'aperto',
                    date: '2026-01-14',
                    details: 'Certificazione LEED richiesta | Budget sostenibile | Team interdisciplinare',
                    contact: 'Francesca Moretti',
                    phone: '+39 051 876543'
                },
                {
                    id: 6,
                    title: 'Valutazione immobile terreno agricolo',
                    type: 'sopralluogo',
                    location: 'Perugia, Umbria',
                    description: 'Valutazione terreno per possibile realizzazione struttura ricettiva',
                    budget: 4000,
                    status: 'aperto',
                    date: '2026-01-13',
                    details: 'Superficie: 5 ettari | Vincoli agricoli | Viabilità da valutare',
                    contact: 'Andrea Ferretti',
                    phone: '+39 075 543210'
                }
            ];
            localStorage.setItem(this.storageKey, JSON.stringify(mockListings));
        }
    }

    getAll() {
        return JSON.parse(localStorage.getItem(this.storageKey)) || [];
    }

    getById(id) {
        const listings = this.getAll();
        return listings.find(l => l.id === parseInt(id));
    }

    add(listing) {
        const listings = this.getAll();
        const newId = Math.max(...listings.map(l => l.id), 0) + 1;
        const newListing = {
            id: newId,
            ...listing,
            date: new Date().toISOString().split('T')[0]
        };
        listings.push(newListing);
        localStorage.setItem(this.storageKey, JSON.stringify(listings));
        return newListing;
    }
}

const listingManager = new ListingManager();
const userManager = new UserManager();
const sessionManager = new SessionManager();

// ============================================
// FORM VALIDATION
// ============================================

class FormValidator {
    constructor(formSelector) {
        this.form = document.querySelector(formSelector);
        if (this.form) {
            this.setupValidation();
        }
    }

    setupValidation() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        const inputs = this.form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('change', () => this.validateField(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const isValid = this.isFieldValid(field, value);

        if (isValid) {
            this.markFieldValid(field);
        } else {
            this.markFieldInvalid(field);
        }

        return isValid;
    }

    isFieldValid(field, value) {
        const name = field.name;
        const type = field.type;

        // Validazione generale: campo obbligatorio
        if (!value && field.hasAttribute('required')) {
            field.dataset.error = 'Questo campo è obbligatorio';
            return false;
        }

        // Validazione email
        if (type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                field.dataset.error = 'Inserisci un email valida';
                return false;
            }
        }

        // Validazione telefono
        if (type === 'tel' && value) {
            const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
            if (!phoneRegex.test(value)) {
                field.dataset.error = 'Inserisci un numero di telefono valido';
                return false;
            }
        }

        // Validazione numero (budget)
        if (name === 'budget' && value) {
            const numValue = parseFloat(value);
            if (isNaN(numValue) || numValue <= 0) {
                field.dataset.error = 'Inserisci un numero valido';
                return false;
            }
            if (numValue < 1000) {
                field.dataset.error = 'Il budget minimo è €1.000';
                return false;
            }
        }

        // Validazione lunghezza
        if (name === 'description' && value && value.length < 20) {
            field.dataset.error = 'La descrizione deve avere almeno 20 caratteri';
            return false;
        }

        return true;
    }

    markFieldValid(field) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
        const feedback = field.parentElement.querySelector('.invalid-feedback');
        if (feedback) {
            feedback.style.display = 'none';
        }
    }

    markFieldInvalid(field) {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
        const feedback = field.parentElement.querySelector('.invalid-feedback');
        if (feedback) {
            feedback.textContent = field.dataset.error || 'Campo non valido';
            feedback.style.display = 'block';
        }
    }

    handleSubmit(e) {
        e.preventDefault();

        const fields = this.form.querySelectorAll('input, textarea, select');
        let isFormValid = true;

        fields.forEach(field => {
            if (!this.validateField(field)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            this.onValidSubmit();
        }
    }

    onValidSubmit() {
        // Override in subclasses
    }

    getFormData() {
        const formData = new FormData(this.form);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        return data;
    }
}

// ============================================
// LISTING FORM HANDLER
// ============================================

class ListingFormHandler extends FormValidator {
    onValidSubmit() {
        const data = this.getFormData();
        const newListing = listingManager.add(data);
        
        this.showSuccessMessage('Inserzione creata con successo!');
        this.form.reset();
        
        // Reset validation
        this.form.querySelectorAll('.is-valid, .is-invalid').forEach(field => {
            field.classList.remove('is-valid', 'is-invalid');
        });

        // Redirect dopo 1.5 secondi
        setTimeout(() => {
            window.location.href = 'listings.html';
        }, 1500);
    }

    showSuccessMessage(message) {
        const alert = document.createElement('div');
        alert.className = 'alert alert-success';
        alert.setAttribute('role', 'alert');
        alert.textContent = message;
        
        this.form.insertBefore(alert, this.form.firstChild);
        
        setTimeout(() => alert.remove(), 3000);
    }
}

// ============================================
// CONTACT FORM HANDLER
// ============================================

class ContactFormHandler extends FormValidator {
    onValidSubmit() {
        const data = this.getFormData();
        
        // Simulazione invio email
        console.log('Messaggio di contatto:', data);
        
        this.showSuccessMessage('Messaggio inviato con successo! Ti contatteremo al più presto.');
        this.form.reset();
        
        this.form.querySelectorAll('.is-valid, .is-invalid').forEach(field => {
            field.classList.remove('is-valid', 'is-invalid');
        });
    }

    showSuccessMessage(message) {
        const alert = document.createElement('div');
        alert.className = 'alert alert-success';
        alert.setAttribute('role', 'alert');
        alert.textContent = message;
        
        this.form.insertBefore(alert, this.form.firstChild);
        
        setTimeout(() => alert.remove(), 4000);
    }
}

// ============================================
// LISTING RENDERER
// ============================================

class ListingRenderer {
    static renderListingCard(listing) {
        const typeLabel = this.getTypeLabel(listing.type);
        const budgetFormatted = `€ ${parseFloat(listing.budget).toLocaleString('it-IT')}`;

        return `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card listing-card">
                    <div class="listing-card-image">
                        <i class="bi bi-building" style="font-size: 3rem; color: #0066cc;"></i>
                    </div>
                    <div class="card-body">
                        <div class="listing-badge">${typeLabel}</div>
                        <h5 class="card-title">${this.escapeHtml(listing.title)}</h5>
                        <p class="card-text">${this.escapeHtml(listing.description.substring(0, 100))}...</p>
                        
                        <div class="listing-meta">
                            <div class="listing-meta-item">
                                <span>📍</span>
                                <span>${this.escapeHtml(listing.location)}</span>
                            </div>
                            <div class="listing-meta-item">
                                <span>📅</span>
                                <span>${new Date(listing.date).toLocaleDateString('it-IT')}</span>
                            </div>
                        </div>

                        <div class="listing-price">${budgetFormatted}</div>
                    </div>
                    <div class="card-footer">
                        <a href="listing-detail.html?id=${listing.id}" class="btn btn-primary btn-sm w-100">
                            Visualizza dettagli
                        </a>
                    </div>
                </div>
            </div>
        `;
    }

    static renderAllListings(containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const listings = listingManager.getAll();
        const html = listings.map(listing => this.renderListingCard(listing)).join('');
        container.innerHTML = html;
    }

    static renderListingDetail(containerId, listingId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const listing = listingManager.getById(listingId);
        if (!listing) {
            container.innerHTML = '<div class="alert alert-danger">Inserzione non trovata</div>';
            return;
        }

        const typeLabel = this.getTypeLabel(listing.type);
        const budgetFormatted = `€ ${parseFloat(listing.budget).toLocaleString('it-IT')}`;

        const html = `
            <div class="row">
                <div class="col-lg-8">
                    <div class="card listing-card mb-4">
                        <div class="listing-card-image" style="height: 400px;">
                            <i class="bi bi-building" style="font-size: 5rem; color: #0066cc;"></i>
                        </div>
                        
                        <div class="card-body">
                            <div class="listing-badge">${typeLabel}</div>
                            <h1>${this.escapeHtml(listing.title)}</h1>

                            <div class="separator"></div>

                            <h3>Descrizione</h3>
                            <p>${this.escapeHtml(listing.description)}</p>

                            <h3>Informazioni tecniche</h3>
                            <p style="font-family: monospace; background-color: #f5f5f5; padding: 1rem; border-radius: 0.375rem; color: #666;">
                                ${this.escapeHtml(listing.details)}
                            </p>

                            <div class="separator"></div>

                            <div class="row">
                                <div class="col-md-6 mb-3">
                                    <h4>Ubicazione</h4>
                                    <p class="text-muted">${this.escapeHtml(listing.location)}</p>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <h4>Compenso richiesto</h4>
                                    <p class="listing-price">${budgetFormatted}</p>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <h4>Data apertura</h4>
                                    <p class="text-muted">${new Date(listing.date).toLocaleDateString('it-IT')}</p>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <h4>Stato</h4>
                                    <p><span class="badge bg-success">Aperto</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="card">
                        <div class="card-body">
                            <h4 class="card-title">Contatti committente</h4>
                            <hr>
                            <p>
                                <strong>Nome:</strong> ${this.escapeHtml(listing.contact)}
                            </p>
                            <p>
                                <strong>Telefono:</strong> ${this.escapeHtml(listing.phone)}
                            </p>
                            <button class="btn btn-primary w-100 mb-2">Contatta</button>
                            <button class="btn btn-outline w-100">Salva inserzione</button>
                        </div>
                    </div>

                    <div class="card mt-4">
                        <div class="card-body">
                            <h5 class="card-title">Istruzioni</h5>
                            <ol style="padding-left: 1.5rem; color: #666;">
                                <li>Contatta il committente</li>
                                <li>Discuti i dettagli specifici</li>
                                <li>Proponi il tuo preventivo</li>
                                <li>Completa il sopralluogo</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = html;
    }

    static getTypeLabel(type) {
        const labels = {
            'sopralluogo': 'Sopralluogo',
            'ristrutturazione': 'Ristrutturazione',
            'progettazione': 'Progettazione',
            'consulenza': 'Consulenza',
            'rilievo': 'Rilievo'
        };
        return labels[type] || type;
    }

    static escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// ============================================
// REGISTRATION & LOGIN HANDLERS
// ============================================

/**
 * Gestisce la registrazione di nuovi utenti
 * Form dinamico basato sul tipo di utente selezionato
 */
function initializeRegisterForm() {
    const userTypeRadios = document.querySelectorAll('input[name="userType"]');
    const formContainer = document.getElementById('dynamic-form-container');
    
    // Mostra/nasconde form dinamico
    userTypeRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const userType = e.target.value;
            renderRegistrationForm(userType, formContainer);
        });
    });

    // Submit del form di registrazione
    document.addEventListener('submit', function(e) {
        if (e.target.id === 'register-form') {
            e.preventDefault();
            handleRegistration();
        }
    });
}

/**
 * Renderizza il form dinamico in base al tipo di utente
 */
function renderRegistrationForm(userType, container) {
    let formHtml = '';

    if (userType === 'studio') {
        formHtml = `
            <div class="form-group mb-4">
                <label class="form-label" for="nome">Nome Studio *</label>
                <input type="text" class="form-control" id="nome" name="nome" placeholder="Es: Studio Architetture Moderne" required>
                <div class="invalid-feedback"></div>
            </div>

            <div class="form-group mb-4">
                <label class="form-label" for="partitaIva">Partita IVA *</label>
                <input type="text" class="form-control" id="partitaIva" name="partitaIva" placeholder="Es: 12345678901" required>
                <div class="invalid-feedback"></div>
            </div>

            <div class="form-group mb-4">
                <label class="form-label" for="citta">Città / Sede *</label>
                <input type="text" class="form-control" id="citta" name="citta" placeholder="Es: Milano" required>
                <div class="invalid-feedback"></div>
            </div>

            <div class="form-group mb-4">
                <label class="form-label" for="telefono">Telefono *</label>
                <input type="tel" class="form-control" id="telefono" name="telefono" placeholder="Es: +39 02 1234567" required>
                <div class="invalid-feedback"></div>
            </div>

            <div class="form-group mb-4">
                <label class="form-label" for="descrizione">Descrizione Studio *</label>
                <textarea class="form-control" id="descrizione" name="descrizione" rows="3" placeholder="Descrivi l'attività del vostro studio..." required></textarea>
                <div class="invalid-feedback"></div>
            </div>

            <div class="form-group mb-4">
                <label class="form-label">Tipologie di sopralluoghi *</label>
                <div style="padding: 1rem; background-color: #f5f5f5; border-radius: 0.375rem;">
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="sopralluogo" name="tipologie" value="sopralluogo">
                        <label class="form-check-label" for="sopralluogo">Sopralluogo generico</label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="ristrutturazione" name="tipologie" value="ristrutturazione">
                        <label class="form-check-label" for="ristrutturazione">Ristrutturazione</label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="progettazione" name="tipologie" value="progettazione">
                        <label class="form-check-label" for="progettazione">Progettazione</label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="consulenza" name="tipologie" value="consulenza">
                        <label class="form-check-label" for="consulenza">Consulenza</label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="rilievo" name="tipologie" value="rilievo">
                        <label class="form-check-label" for="rilievo">Rilievo architettonico</label>
                    </div>
                </div>
                <div class="invalid-feedback d-block" style="display: none;">Seleziona almeno una tipologia</div>
            </div>
        `;
    } else if (userType === 'professionista') {
        formHtml = `
            <div class="form-group mb-4">
                <label class="form-label" for="nome">Nome *</label>
                <input type="text" class="form-control" id="nome" name="nome" placeholder="Es: Luca" required>
                <div class="invalid-feedback"></div>
            </div>

            <div class="form-group mb-4">
                <label class="form-label" for="cognome">Cognome *</label>
                <input type="text" class="form-control" id="cognome" name="cognome" placeholder="Es: Rossi" required>
                <div class="invalid-feedback"></div>
            </div>

            <div class="form-group mb-4">
                <label class="form-label" for="professione">Professione *</label>
                <select class="form-select" id="professione" name="professione" required>
                    <option value="">Seleziona professione</option>
                    <option value="Architetto">Architetto</option>
                    <option value="Ingegnere">Ingegnere</option>
                    <option value="Geometra">Geometra</option>
                    <option value="Perito">Perito</option>
                    <option value="Altro">Altro</option>
                </select>
                <div class="invalid-feedback"></div>
            </div>

            <div class="form-group mb-4">
                <label class="form-label" for="areaGeografica">Area geografica operativa *</label>
                <input type="text" class="form-control" id="areaGeografica" name="areaGeografica" placeholder="Es: Lombardia" required>
                <div class="invalid-feedback"></div>
            </div>

            <div class="form-group mb-4">
                <label class="form-label" for="telefono">Telefono *</label>
                <input type="tel" class="form-control" id="telefono" name="telefono" placeholder="Es: +39 333 1234567" required>
                <div class="invalid-feedback"></div>
            </div>

            <div class="form-group mb-4">
                <label class="form-label">Competenze *</label>
                <div style="padding: 1rem; background-color: #f5f5f5; border-radius: 0.375rem;">
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="progettazione2" name="competenze" value="progettazione">
                        <label class="form-check-label" for="progettazione2">Progettazione</label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="rilievo2" name="competenze" value="rilievo">
                        <label class="form-check-label" for="rilievo2">Rilievo</label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="restauro" name="competenze" value="restauro">
                        <label class="form-check-label" for="restauro">Restauro</label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="consulenza2" name="competenze" value="consulenza">
                        <label class="form-check-label" for="consulenza2">Consulenza</label>
                    </div>
                    <div class="form-check">
                        <input class="form-check-input" type="checkbox" id="strutture" name="competenze" value="strutture">
                        <label class="form-check-label" for="strutture">Strutture</label>
                    </div>
                </div>
                <div class="invalid-feedback d-block" style="display: none;">Seleziona almeno una competenza</div>
            </div>

            <div class="form-group mb-4">
                <label class="form-label" for="bio">Bio professionale *</label>
                <textarea class="form-control" id="bio" name="bio" rows="3" placeholder="Raccontaci la tua esperienza..." required></textarea>
                <div class="invalid-feedback"></div>
            </div>
        `;
    }

    container.innerHTML = formHtml;
}

/**
 * Gestisce il submit del form di registrazione
 */
function handleRegistration() {
    const userType = document.querySelector('input[name="userType"]:checked')?.value;
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const passwordConfirm = document.getElementById('passwordConfirm').value;

    // Validazione base
    if (!userType) {
        alert('Seleziona un tipo di utente');
        return;
    }

    if (password !== passwordConfirm) {
        alert('Le password non coincidono');
        return;
    }

    if (password.length < 6) {
        alert('La password deve avere almeno 6 caratteri');
        return;
    }

    // Verifica email già registrata
    if (userManager.getByEmail(email)) {
        alert('Email già registrata');
        return;
    }

    // Raccogli dati aggiuntivi
    const userData = {
        type: userType,
        email: email,
        password: password
    };

    if (userType === 'studio') {
        userData.nome = document.getElementById('nome').value.trim();
        userData.partitaIva = document.getElementById('partitaIva').value.trim();
        userData.citta = document.getElementById('citta').value.trim();
        userData.telefono = document.getElementById('telefono').value.trim();
        userData.descrizione = document.getElementById('descrizione').value.trim();
        userData.tipologie = Array.from(document.querySelectorAll('input[name="tipologie"]:checked')).map(el => el.value);
        
        if (userData.tipologie.length === 0) {
            alert('Seleziona almeno una tipologia di sopralluogo');
            return;
        }
    } else if (userType === 'professionista') {
        userData.nome = document.getElementById('nome').value.trim();
        userData.cognome = document.getElementById('cognome').value.trim();
        userData.professione = document.getElementById('professione').value;
        userData.areaGeografica = document.getElementById('areaGeografica').value.trim();
        userData.telefono = document.getElementById('telefono').value.trim();
        userData.competenze = Array.from(document.querySelectorAll('input[name="competenze"]:checked')).map(el => el.value);
        userData.bio = document.getElementById('bio').value.trim();
        userData.disponibilita = 'Disponibile';

        if (userData.competenze.length === 0) {
            alert('Seleziona almeno una competenza');
            return;
        }
    }

    // Registra utente
    try {
        const newUser = userManager.register(userData);
        alert('Registrazione completata! Accedi con le tue credenziali.');
        window.location.href = 'login.html';
    } catch (error) {
        alert('Errore durante la registrazione: ' + error.message);
    }
}

/**
 * Gestisce il login
 */
function initializeLoginForm() {
    const form = document.getElementById('login-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
}

/**
 * Processa il login
 */
function handleLogin() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const user = userManager.getByEmail(email);

    if (!user) {
        alert('Email non registrata');
        return;
    }

    if (user.password !== password) {
        alert('Password errata');
        return;
    }

    // Login riuscito
    sessionManager.login(user);
    
    // Redirect alla dashboard corretta
    if (user.type === 'studio') {
        window.location.href = 'dashboard-studio.html';
    } else if (user.type === 'professionista') {
        window.location.href = 'dashboard-professional.html';
    }
}

/**
 * Aggiorna il navbar con le informazioni della sessione utente
 */
function updateNavbarWithSession() {
    const session = sessionManager.getCurrentSession();
    const navbarPlaceholder = document.getElementById('navbar-session');
    
    if (!navbarPlaceholder) return;

    if (session) {
        const user = sessionManager.getCurrentUser();
        if (user) {
            const displayName = user.type === 'studio' ? user.nome : `${user.nome} ${user.cognome}`;
            const userType = user.type === 'studio' ? '📊 Studio' : '👤 Professionista';

            navbarPlaceholder.innerHTML = `
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <span style="color: #666; font-size: 0.9rem;">
                        <strong>${displayName}</strong><br>
                        <small>${userType}</small>
                    </span>
                    <button class="btn btn-sm btn-outline" onclick="handleLogout()" style="margin: 0;">
                        Logout
                    </button>
                </div>
            `;
        }
    } else {
        navbarPlaceholder.innerHTML = `
            <div style="display: flex; gap: 1rem; margin-left: 2rem;">
                <a href="register.html" class="btn btn-sm btn-primary">Iscriviti</a>
                <a href="login.html" class="btn btn-sm btn-outline">Accedi</a>
            </div>
        `;
    }
}

/**
 * Gestisce il logout
 */
function handleLogout() {
    if (confirm('Sei sicuro di voler uscire?')) {
        sessionManager.logout();
        window.location.href = '../index.html';
    }
}

// ============================================
// PAGE INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Render listings page
    if (document.getElementById('listings-container')) {
        ListingRenderer.renderAllListings('listings-container');
    }

    // Render listing detail page
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('id') && document.getElementById('listing-detail-container')) {
        const listingId = urlParams.get('id');
        ListingRenderer.renderListingDetail('listing-detail-container', listingId);
    }

    // Initialize forms
    if (document.getElementById('listing-form')) {
        new ListingFormHandler('#listing-form');
    }

    if (document.getElementById('contact-form')) {
        new ContactFormHandler('#contact-form');
    }

    if (document.getElementById('register-form')) {
        initializeRegisterForm();
    }

    if (document.getElementById('login-form')) {
        initializeLoginForm();
    }

    // Update navbar with user session
    updateNavbarWithSession();

    // Smooth scroll per i link
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Animate elements on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    });

    document.querySelectorAll('.card, .section').forEach(el => {
        observer.observe(el);
    });
});
