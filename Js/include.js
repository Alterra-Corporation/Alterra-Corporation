const placeholder = document.getElementById('footer-placeholder');

if (placeholder) {
    fetch('/partials/footer.html')
        .then(response => {
            if (!response.ok) throw new Error('Footer introuvable');
            return response.text();
        })
        .then(html => {
            placeholder.outerHTML = html;
        })
        .catch(error => console.error(error));
}