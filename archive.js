var search = document.getElementById("searchInput");
var sections = document.getElementsByClassName("artist-section");

var allBtn = document.getElementById("all");
var repinBtn = document.getElementById("repin");
var aivazovskyBtn = document.getElementById("aivazovsky");
var vrubelBtn = document.getElementById("vrubel");
var geBtn = document.getElementById("ge");


function filterArtist(sectionId) {
  search.value = "";
 
  var allCards = document.getElementsByClassName("card");
  for (var c = 0; c < allCards.length; c++) {
    allCards[c].style.display = "block";
  }

  for (var i = 0; i < sections.length; i++) {
    if (sectionId === "all" || sections[i].id === sectionId) {
      sections[i].style.display = "block";
    } else {
      sections[i].style.display = "none";
    }
  }
}

allBtn.addEventListener("click", function () {
  filterArtist("all");
});

repinBtn.addEventListener("click", function () {
  filterArtist("sec-repin");
});

aivazovskyBtn.addEventListener("click", function () {
  filterArtist("sec-aivazovsky");
});

vrubelBtn.addEventListener("click", function () {
  filterArtist("sec-Vrubel"); 
});

geBtn.addEventListener("click", function () {
  filterArtist("sec-ge");
});



search.addEventListener("keyup", function () {
  var filterText = search.value.toLowerCase();

  for (var i = 0; i < sections.length; i++) {
    var sectionCards = sections[i].getElementsByClassName("card");
    var hasVisibleCard = false;

    for (var j = 0; j < sectionCards.length; j++) {
      var cardText = sectionCards[j].textContent.toLowerCase();
      if (cardText.indexOf(filterText) > -1) {
        sectionCards[j].style.display = "block";
        hasVisibleCard = true;
      } else {
        sectionCards[j].style.display = "none";
      }
    }

    if (hasVisibleCard) {
      sections[i].style.display = "block";
    } else {
      sections[i].style.display = "none";
    }
  }
});
filterArtist("all");