# 🚀 COME APRIRE IL SITO SPLIT

## ⚡ OPZIONE 1: VELOCE (Consigliato - 30 secondi)

### Su Windows
```
1. Apri PowerShell o Cmd
2. Digita: cd "c:\Users\CAdre\Desktop\SPLit IV\SPLit IV"
3. Digita: python -m http.server 8000
4. Apri browser: http://localhost:8000
```

### Su macOS/Linux
```
1. Apri Terminale
2. Digita: cd /Users/CAdre/Desktop/SPLit\ IV/SPLit\ IV
3. Digita: python3 -m http.server 8000
4. Apri browser: http://localhost:8000
```

---

## 🖱️ OPZIONE 2: DOPPIO-CLICK (Più semplice)

### Windows
1. Vai a: `c:\Users\CAdre\Desktop\SPLit IV\SPLit IV`
2. Doppio-click su: **start-server.bat**
3. Si apre una finestra cmd
4. Apri browser: http://localhost:8000

### macOS/Linux
1. Vai a: `/Users/CAdre/Desktop/SPLit IV/SPLit IV`
2. Doppio-click su: **start-server.sh** 
   (Oppure: `chmod +x start-server.sh && ./start-server.sh`)
3. Si apre Terminale
4. Apri browser: http://localhost:8000

---

## 🎯 OPZIONE 3: APERTURA DIRETTA (Meno compatibile)

Semplicemente doppio-click su **index.html**

⚠️ **Nota**: Potrebbe non funzionare completamente. Usa l'Opzione 1 o 2 per risultati migliori.

---

## ✅ Saprai che funziona quando:

1. Vedi la **homepage di SPLIT**
2. Il navbar ha il logo **SPLIT.**
3. Puoi cliccare su **"Sfoglia inserzioni"**
4. La pagina è **responsiva** (ridimensiona il browser)
5. **Nessun errore** nella console (F12)

---

## 🧪 Test Rapido

```
1. Vai a http://localhost:8000
2. Clicca su "Inserzioni" nel navbar
3. Dovresti vedere 6 card con progetti
4. Clicca su una card → vedi i dettagli
5. Vai a "Pubblica inserzione" → compila il form
6. Clicca "Pubblica" → reindirizzato a inserzioni
7. La tua inserzione è lì! ✅
```

---

## 🆘 Se non funziona...

### "Connessione rifiutata" / "Impossibile raggiungere il server"
- Assicurati che il terminale/cmd ancora in esecuzione
- Assicurati di avere digitato correttamente il comando
- Prova: `python --version` per verificare Python

### "Pagina bianca"
- Prova Ctrl+F5 (hard refresh)
- Controlla DevTools (F12) per errori

### "Inserzioni non appaiono"
- F12 → Console → Digita: `listingManager.getAll()`
- Dovresti vedere un array di 6 inserzioni
- Se vuoto: `localStorage.clear()` e ricarica

---

## 📖 Dopo aver aperto...

Leggi:
1. **QUICKSTART.md** - 5 minuti per imparare come usarlo
2. **README.md** - Documentazione completa
3. **DOCUMENTATION.md** - Guida tecnica

---

## 🎁 Bonus

Il sito è **completamente offline**. Non ha bisogno di internet una volta aperto (eccetto il primo caricamento di Bootstrap).

Puoi:
- ✅ Aprirlo senza wifi (dopo primo caricamento)
- ✅ Creare inserzioni e salvarle offline
- ✅ Modificare il codice in tempo reale (F5 per ricaricare)
- ✅ Copiare la cartella ovunque ti serva

---

**Buon uso! 🚀**

Se hai domande, controlla la documentazione nella cartella del progetto.
