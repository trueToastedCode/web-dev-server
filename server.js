const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = process.env.PORT || 3000;

// LIVERELOAD (nur im Development)
if (process.env.NODE_ENV === 'development') {
    const livereload = require('livereload');
    
    const liveReloadServer = livereload.createServer({
        exts: ['html', 'css', 'js'],
        delay: 100
    });
    liveReloadServer.watch(path.join(__dirname, 'public'));
    
    console.log('✅ LiveReload Server gestartet auf Port 35729');
}

// Logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Static Files
app.use(express.static('public'));

// Body Parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/:page', (req, res) => {
    const page = req.params.page;
    const htmlFile = page.endsWith('.html') ? page : `${page}.html`;
    const filePath = path.join(__dirname, 'public', htmlFile);
    
    if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
    }
});

app.get('/api/data', (req, res) => {
    res.json({
        message: 'Hallo von Express!',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV,
        livereload: 'aktiv'
    });
});

app.post('/api/contact', (req, res) => {
    console.log('Form Daten:', req.body);
    res.json({ success: true, data: req.body });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Etwas ist schief gelaufen!');
});

// Server starten
app.listen(PORT, '0.0.0.0', () => {
    console.log(`
    🚀 Server läuft auf http://localhost:${PORT}
    📁 Serving files from: ${path.join(__dirname, 'public')}
    🔄 Nodemon beobachtet Änderungen
    🌐 LiveReload auf Port 35729
    `);
});