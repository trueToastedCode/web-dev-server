document.addEventListener('DOMContentLoaded', () => {
    console.log('Express Dev Server läuft!');
    
    const fetchBtn = document.getElementById('fetchBtn');
    const result = document.getElementById('result');
    
    if (fetchBtn) {
        fetchBtn.addEventListener('click', async () => {
            try {
                const response = await fetch('/api/data');
                const data = await response.json();
                result.innerHTML = `
                    <div class="success">
                        <strong>Server Response:</strong><br>
                        ${data.message}<br>
                        <small>${data.timestamp}</small>
                    </div>
                `;
            } catch (error) {
                result.innerHTML = `<div class="error">Fehler: ${error.message}</div>`;
            }
        });
    }
    
    const contactForm = document.getElementById('contactForm');
    const formResult = document.getElementById('formResult');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                formResult.innerHTML = `
                    <div class="success">
                        ✅ Formular erfolgreich gesendet!<br>
                        <pre>${JSON.stringify(result.data, null, 2)}</pre>
                    </div>
                `;
                contactForm.reset();
            } catch (error) {
                formResult.innerHTML = `<div class="error">Fehler beim Senden: ${error.message}</div>`;
            }
        });
    }
});