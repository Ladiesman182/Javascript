
const produkter = {
    Volleyball: {
        navn: "Volleyball",
        pris: 5000,
        bilde: "Bilder/1.png"
    },

    Volleyballsko: {
        navn: "Volleyballsko",
        pris: 1275,
        bilde: "Bilder/2.png"
    },

    Knebeskyttere: {
        navn: "Knebeskyttere",
        pris: 10000,
        bilde: "Bilder/5.jpg"
    },

    Volleyballbager: {
        navn: "Volleyballbager",
        pris: 1,
        bilde: "Bilder/3.jpg"
    },

    Volleyballtrøyer: {
        navn: "Volleyballtrøyer",
        pris: 10000,
        bilde: "Bilder/4.png"
    }
}


// Her henter jeg ID-en til produktet fra nettadressen
const id = new URLSearchParams(window.location.search).get("id")
const produkt = produkter[id]

// sjekker om produktet og bildet finnes
if (produkt && document.getElementById("bilde")) {

    // Her viser jeg riktig bilde, navn og pris på nettsiden
    document.getElementById("bilde").src = produkt.bilde
    document.getElementById("bilde").alt = produkt.navn
    document.getElementById("navn").textContent = produkt.navn
    document.getElementById("pris").textContent = produkt.pris + " kr"
}


// Her lager jeg en tom array som skal inneholde produktene i handlekurven
let handlekruv = []

// Her henter jeg handlekurven som er lagret i nettleseren
const lagret = localStorage.getItem("handlekurv")
if (lagret !== null) {
    handlekruv = JSON.parse(lagret)
}


function add_kurv() {
    handlekruv.push(id)
    localStorage.setItem("handlekurv", JSON.stringify(handlekruv))
}



function fjern_fra_kurv(index) {
    handlekruv.splice(index, 1)
    localStorage.setItem("handlekurv", JSON.stringify(handlekruv))
    location.reload()
}



function tom_kurv() {

    handlekruv = []
    localStorage.setItem("handlekurv", JSON.stringify(handlekruv))
    document.getElementById("kurv-innhold").innerHTML = ""
    document.getElementById("sum").textContent = "Sum: 0Kr"
}


// Her finner jeg boksen der produktene i handlekurven skal vises
const boks = document.getElementById("kurv-innhold")

if (boks) {
    let sum = 0
    for (let i = 0; i < handlekruv.length; i++) { // Jeg går gjennom alle produktene i handlekurven
        const vare = produkter[handlekruv[i]] // Jeg henter informasjon om produktet
        
        boks.innerHTML += `
            <div class="kruv-rad">
                <img src="${vare.bilde}" alt="${vare.navn}">
                <span>${vare.pris} kr </span>
                <span>${vare.navn}</span>
                <button onclick="fjern_fra_kurv(${i})">Fjern</button>
            </div>
        `

        // Jeg legger produktets pris til totalsummen
        sum = sum + vare.pris
    }

    // Jeg viser den totale prisen på handlekurven
    document.getElementById("sum").textContent = "Sum: " + sum + " Kr"
}



const sok = document.getElementById("sok")

if (sok) {
    sok.addEventListener("input", function () {
        const tekst = sok.value.toLowerCase()
        const kort = document.querySelectorAll(".produkter")   // Jeg går gjennom alle produktkortene
      
        for (let i = 0; i < kort.length; i++) {  // Jeg går gjennom alle produktkortene
            const navn = kort[i].querySelector("h3").textContent.toLowerCase() // Jeg henter produktnavnet
            if (navn.includes(tekst)) {
                kort[i].style.display = ""
            } else {
                kort[i].style.display = "none"
            }
        }
    })
}