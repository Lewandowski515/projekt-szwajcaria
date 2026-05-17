var szlaki = {
    zermatt: {
        nazwa: "Szlak w okolicy Zermatt z widokiem na Matterhorn",
        opis: "Dobry wybór dla osób, które chcą zobaczyć jeden z najbardziej znanych widoków w Szwajcarii.",
        poziom: "średni",
        czas: "około 2-4 godziny"
    },
    interlaken: {
        nazwa: "Trasa Harder Kulm",
        opis: "Szlak nad Interlaken, z którego widać jeziora i góry. Można też wjechać kolejką, jeśli ktoś nie chce iść całej trasy.",
        poziom: "średni",
        czas: "około 2-3 godziny"
    },
    lucerna: {
        nazwa: "Spacer na Rigi",
        opis: "Rigi jest nazywana królową gór. To dobry region na widoki, jezioro i spokojniejszą wycieczkę.",
        poziom: "łatwy/średni",
        czas: "około 2 godziny"
    },
    ticino: {
        nazwa: "Szlak Monte San Salvatore",
        opis: "Trasa w bardziej włoskiej części Szwajcarii. Są tam ładne widoki na Lugano i jezioro.",
        poziom: "średni",
        czas: "około 2-3 godziny"
    },
    zurych: {
        nazwa: "Uetliberg",
        opis: "Prosty szlak blisko Zurychu. Nadaje się, gdy ktoś jest w mieście, ale chce też zobaczyć trochę natury.",
        poziom: "łatwy",
        czas: "około 1-2 godziny"
    }
};

var kolorBtn = document.getElementById("kolorBtn");
var sekcje = document.querySelectorAll("section");
var szlakBtn = document.getElementById("szlakBtn");
var region = document.getElementById("region");
var wynikSzlaku = document.getElementById("wynikSzlaku");

szlakBtn.addEventListener("click", function() {
    var wybranyRegion = region.value;
    var szlak = szlaki[wybranyRegion];

    wynikSzlaku.innerHTML = "<b>" + szlak.nazwa + "</b><br>" +
        szlak.opis + "<br>" +
        "Poziom: " + szlak.poziom + "<br>" +
        "Czas przejścia: " + szlak.czas;
});

kolorBtn.addEventListener("click", function() {
    for (var i = 0; i < sekcje.length; i++) {
        sekcje[i].classList.toggle("ramka-aktywna");
    }
});
