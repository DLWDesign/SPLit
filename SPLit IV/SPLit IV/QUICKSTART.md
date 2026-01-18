# SPLIT - Guida Rapida di Avvio

## 🚀 Come Iniziare (5 minuti)

### Opzione 1: Server Locale (Consigliato)

#### Windows
1. Apri una finestra **Cmd** o **PowerShell** nella cartella del progetto
2. Digita:
   ```
   python -m http.server 8000
   ```
3. Apri il browser: **http://localhost:8000**

Oppure, doppio-click su `start-server.bat` (se disponibile)

#### macOS/Linux
1. Apri **Terminale** nella cartella del progetto
2. Digita:
   ```
   python3 -m http.server 8000
   ```
3. Apri il browser: **http://localhost:8000**

Oppure, nel terminale:
```bash
chmod +x start-server.sh
./start-server.sh
```

### Opzione 2: Apertura Diretta
Semplicemente **double-click su `index.html`** per aprire la homepage.

⚠️ **Nota**: Alcuni browser potrebbero non funzionare correttamente con il protocollo `file://`. Usa il server locale per il massimo di compatibility.

---

## 📱 Navigazione

### Homepage
- **URL**: `http://localhost:8000/`
- Presenta la piattaforma
- Pulsanti di navigazione vers le altre sezioni

### Inserzioni
- **URL**: `pages/listings.html`
- Mostra tutte le 6 inserzioni mock
- Clicca su una card per vedere i dettagli

### Pubblica Inserzione
- **URL**: `pages/create-listing.html`
- Form per aggiungere una nuova inserzione
- I dati vengono salvati in Local Storage
- Dopo il submit, redirect automatico a listings.html

### Dettagli Inserzione
- **URL**: `pages/listing-detail.html?id=1`
- Mostra informazioni complete
- Info committente
- Suggerimenti di azioni

### Chi Siamo
- **URL**: `pages/about.html`
- Missione e valori
- Team members
- Come funziona la piattaforma

### Contatti
- **URL**: `pages/contact.html`
- Form di contatto con validazione
- Indirizzi e telefono
- Link ai social media

---

## 🧪 Test Rapidi

### Test 1: Visualizzare Inserzioni
1. Vai a **Inserzioni** dal menu
2. Dovresti vedere 6 card con i dati mock
3. Clicca su una per vedere i dettagli

### Test 2: Creare Inserzione
1. Vai a **Pubblica Inserzione**
2. Compila il form:
   - Tipo: Scegli una categoria
   - Titolo: "Test Inserzione"
   - Descrizione: "Una descrizione molto lunga e dettagliata per testare la validazione con minimo 20 caratteri"
   - Ubicazione: "Roma, Lazio"
   - Budget: "5000"
   - Nome: "Tester"
   - Telefono: "+39 02 1234567"
3. Clicca **Pubblica inserzione**
4. Dovresti essere reindirizzato a listings.html
5. La nuova inserzione appare in alto nella lista

### Test 3: Validazione Form
1. Vai a **Pubblica Inserzione** o **Contatti**
2. Lascia vuoto un campo obbligatorio (tipo "Title")
3. Clicca in un altro campo → dovrebbe comparire errore rosso
4. Compila correttamente → errore scompare, diventa verde
5. Per email/telefono, prova formati non validi

### Test 4: Responsive Design
1. Apri la homepage
2. Premi **F12** per DevTools
3. Clicca su "Responsive Design Mode" (o Ctrl+Shift+M)
4. Cambia dimensioni dello schermo:
   - **Desktop** (1200px+): Layout a 3 colonne per cards
   - **Tablet** (768-1023px): Layout a 2 colonne
   - **Mobile** (< 768px): Layout a 1 colonna

### Test 5: Local Storage (Persistenza Dati)
1. Pubblica un'inserzione (vedi Test 2)
2. Premi **F12** → **Application** → **Local Storage**
3. Dovresti vedere `split_listings` con le tue inserzioni
4. Chiudi completamente il browser e riaprilo
5. Vai a **Inserzioni**: la tua inserzione è ancora lì!

---

## 💾 Local Storage

Il sito salva i dati nel browser. Per cancellare tutto e ricominciare:

1. Premi **F12** → **Application** → **Local Storage**
2. Clicca destro su `split_listings` → **Delete**
3. Ricarica la pagina (F5)
4. Torneranno i 6 dati mock iniziali

Oppure, da console (F12 → **Console**):
```javascript
localStorage.clear()
location.reload()
```

---

## 🎨 Personalizzazione Rapida

### Cambia Colore Principale (Blu → Altro)

1. Apri `assets/css/style.css`
2. Trova questa riga all'inizio:
   ```css
   --accent-blue: #0066cc;
   ```
3. Cambia il codice colore. Esempi:
   - Rosso: `#ff0000`
   - Verde: `#00aa00`
   - Arancione: `#ff8800`
4. Salva il file (Ctrl+S)
5. Ricarica il browser (Ctrl+F5 per cancellare cache)

### Cambia Nome della Piattaforma

1. Apri un file HTML (es: `index.html`)
2. Trova: `SPLIT<span>.</span>`
3. Cambia in: `TUONOME<span>.</span>`
4. Fai lo stesso in tutti gli altri file HTML (cerca "SPLIT")

### Aggiungi Più Inserzioni Mock

1. Apri `assets/js/main.js`
2. Trova la sezione `const mockListings = [`
3. Aggiungi un nuovo oggetto:
   ```javascript
   {
       id: 7,
       title: "Mio nuovo progetto",
       type: "sopralluogo",
       location: "Napoli, Campania",
       description: "Una descrizione del mio progetto...",
       budget: 3500,
       status: "aperto",
       date: "2026-01-20",
       details: "Dettagli tecnici...",
       contact: "Nome Committente",
       phone: "+39 08 1234567"
   }
   ```
4. Salva e ricarica

---

## 📊 Struttura Cartelle

```
SPLit IV/
├── index.html                    ← Homepage
├── pages/
│   ├── listings.html            ← Elenco inserzioni
│   ├── listing-detail.html      ← Dettagli inserzione
│   ├── create-listing.html      ← Pubblica inserzione
│   ├── about.html               ← Chi siamo
│   └── contact.html             ← Contatti
├── assets/
│   ├── css/
│   │   └── style.css            ← Stili custom (personalizza qui!)
│   ├── js/
│   │   └── main.js              ← Logica JavaScript
│   └── img/                     ← (vuota, pronta per tue immagini)
├── README.md                    ← Documentazione completa
├── DOCUMENTATION.md             ← Guida tecnica JavaScript
├── QUICKSTART.md               ← Questo file
└── start-server.bat/sh         ← Script per avviare il server
```

---

## 🛠 Troubleshooting

### "Pagina bianca / Non carica nulla"
- Assicurati di usare il server locale (http://localhost:8000)
- Non aprire direttamente il file HTML dal file manager
- Prova a ricaricare la pagina (Ctrl+F5)

### "Inserzioni non appaiono"
- Apri DevTools (F12)
- Va a **Console**
- Digita: `listingManager.getAll()`
- Dovresti vedere un array di 6 inserzioni
- Se vuoto, prova: `localStorage.clear()` e ricarica

### "Form non si valida"
- Apri DevTools (F12) → **Console**
- Inserisci: `new FormValidator('#contact-form')`
- Dovrebbe creare un validatore senza errori
- Se ci sono errori, controllali in console

### "Responsive non funziona"
- Assicurati che nella sezione `<head>` di ogni HTML ci sia:
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ```
- Se è presente, prova Ctrl+F5 (hard refresh)

### "Bootstrap non carica"
- Apri DevTools (F12) → **Network**
- Dovresti vedere `cdn.jsdelivr.net` con status 200
- Se è 404, potrebbe essere un problema di connessione internet

---

## 📞 Supporto

Se hai problemi:

1. **Controlla la Console** (F12 → Console)
   - Gli errori JavaScript appariranno qui
   - Copia-incolla gli errori se chiedi aiuto

2. **Controlla Local Storage** (F12 → Application → Local Storage)
   - Verifica che `split_listings` sia presente
   - Clicca su di esso per vedere i dati

3. **Ricarica pagina** 
   - F5 = refresh normale
   - Ctrl+F5 = hard refresh (svuota cache)
   - Ctrl+Shift+Delete = apri impostazioni storage

4. **Ripristina come nuovo**
   - Cancella tutto: `localStorage.clear()`
   - Ricarica: `location.reload()`

---

## 🎉 Ready to Go!

Hai tutto quello che ti serve. Goditi il sito! 🚀

Per domande tecniche o feedback, consulta la **DOCUMENTATION.md** completa.

---

**Versione**: 1.0  
**Data**: Gennaio 2026  
**Stato**: ✅ Pronto per la produzione
