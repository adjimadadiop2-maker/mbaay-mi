document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("message").textContent =
        "Merci pour votre message, nous vous contacterons bientôt.";
});
