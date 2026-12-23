// Search movies by name and category
function searchMovies() {
    var searchValue = document.getElementById("search").value.toLowerCase();
    var selectedGenre = document.getElementById("genre").value;
    var movieCards = document.getElementsByClassName("movie-card");
    var foundMovies = 0;

    for (var i = 0; i < movieCards.length; i++) {
        var movieName = movieCards[i].getElementsByTagName("h3")[0].innerText.toLowerCase();
        var movieGenre = movieCards[i].getAttribute("data-genre");

        if (movieName.includes(searchValue) &&
            (selectedGenre == "all" || movieGenre == selectedGenre)) {
            movieCards[i].style.display = "block";
            foundMovies++;
        } else {
            movieCards[i].style.display = "none";
        }
    }

    if (foundMovies == 0) {
        document.getElementById("noResult").style.display = "block";
    } else {
        document.getElementById("noResult").style.display = "none";
    }
}

// Show a short description of the selected movie
function showDetails(movieName, movieDescription) {
    alert(movieName + "\n\n" + movieDescription);
}

// Add or remove a movie from favourites
function toggleFavourite(button) {
    if (button.innerText == "♡ Favourite") {
        button.innerText = "♥ Added";
        button.classList.add("saved");
    } else {
        button.innerText = "♡ Favourite";
        button.classList.remove("saved");
    }
}

// Display a message when the contact form is submitted
function sendMessage(event) {
    event.preventDefault();

    var visitorName = document.getElementById("visitorName").value;
    alert("Thank you, " + visitorName + "! Your message has been received.");

    document.getElementById("visitorName").value = "";
    document.getElementById("visitorEmail").value = "";
    document.getElementById("visitorMessage").value = "";
}
