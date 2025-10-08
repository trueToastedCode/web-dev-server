const express = require('express');
const path = require('path');
const livereload = require('livereload');
const connectLivereload = require('connect-livereload');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// LiveReload nur in Development
if (process.env.NODE_ENV !== 'production') {
    // Middleware injiziert das LiveReload-Script automatisch
    app.use(connectLivereload());
    
    // LiveReload Server erstellen
    const liveReloadServer = livereload.createServer();
    liveReloadServer.watch(path.join(__dirname, 'public'));
    
    // Server-Neustart auch überwachen
    liveReloadServer.server.once("connection", () => {
        setTimeout(() => {
            liveReloadServer.refresh("/");
        }, 100);
    });
    
    console.log('🔄 LiveReload aktiviert');
}

// Static Files
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.get('/api/data', (req, res) => {
    res.json({
        message: 'Hallo vom Express Server! 🚀',
        timestamp: new Date().toLocaleString('de-DE'),
        status: 'success'
    });
});

app.post('/api/contact', (req, res) => {
    console.log('Formular erhalten:', req.body);
    res.json({
        success: true,
        message: 'Daten erfolgreich empfangen',
        data: req.body
    });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route nicht gefunden' });
});

// Server starten
app.listen(PORT, () => {
    console.log(`✅ Server läuft auf http://localhost:${PORT}`);
});