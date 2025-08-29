$(document).ready(function() {
    // Add smooth scrolling for in-page links
    $("a").on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            const hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top
            }, 800);
        }
    });
});

$('#registrationForm').on('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission
    $(this).hide(); // Hide the form
    $('#thankYouMessage').show(); // Show the thank you message
});



