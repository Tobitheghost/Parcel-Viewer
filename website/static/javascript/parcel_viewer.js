let search_input = document.getElementById("addressInput")
let search_results = document.getElementById("searchResults")
let search_button = document.getElementById("searchSVG")
let search_clear = document.getElementById("cancelSVG")
let search_box = document.getElementById("searchBox")
let inert_background = document.getElementById("inertBackground")
let search_output_wrapper = document.getElementById("searchOutputWrapper")

search_input.addEventListener("focus", (event) => {
    searchFocus()
})

inert_background.addEventListener("click", (event) => {
    searchUnFocus()
})

search_button.addEventListener("click", (event) => {
    searchAddress()
})

search_clear.addEventListener("click", (event) => {
    search_input.value = ""
})

search_input.addEventListener("input", (event) => {
    searchAddress()
});

function searchFocus() {
    search_box.classList.add("active")
    search_results.classList.remove("hidden")
    inert_background.classList.remove("hidden")
    search_output_wrapper.classList.add("hidden")
}

function searchUnFocus() {
    search_box.classList.remove("active")
    search_results.classList.add("hidden")
    inert_background.classList.add("hidden")
    search_output_wrapper.classList.remove("hidden")
}

function searchAddress() {

    let data = new FormData()
    data.append("address_input", search_input.value)

    fetch("./search", {"method": "POST", "body": data})
    .then(response => response.json())  
    .then(json => {
        document.getElementById("searchResults").innerHTML = "";
        json.forEach((element) => {
            let optionElm = document.createElement("p")
            optionElm.setAttribute("id", element.id)
            optionElm.setAttribute("address", element.address)
            optionElm.setAttribute("onclick", "searchParcel(this)")
            optionElm.innerHTML = element.address
            document.getElementById("searchResults").appendChild(optionElm)
        });
    });
};

function searchParcel(elm) {

    let data = new FormData()
    data.append("address_id", elm.getAttribute("id"))

    fetch('./results', {"method": "POST", "body": data})
    .then(response => response.json())  
    .then(json => {
        document.getElementById("searchOutput").innerHTML = "";
        let addressElm = document.createElement("p")
        let addressSpan = document.createElement("span")
        addressSpan.innerText = "Address: "
        addressElm.appendChild(addressSpan)
        addressElm.append(json.full_address)
        let ownerNameElm = document.createElement("p")
        let ownerNameSpan = document.createElement("span")
        ownerNameSpan.innerText = "Owner Name: "
        ownerNameElm.appendChild(ownerNameSpan)
        ownerNameElm.append(json.owner_name)
        let landUseElm = document.createElement("p")
        let landUseSpan = document.createElement("span")
        landUseSpan.innerText = "Land Use: "
        landUseElm.appendChild(landUseSpan)
        landUseElm.append(json.landusedesc)
        let effectiveDateElm = document.createElement("p")
        let assessmentEffectiveDate = json.assessment_effective_date.split(" ")
        let effectiveDateSpan = document.createElement("span")
        effectiveDateSpan.innerText = "Effective Date: "
        effectiveDateElm.appendChild(effectiveDateSpan)
        effectiveDateElm.append(assessmentEffectiveDate[0])
        let landValueElm = document.createElement("p")
        let landValueSpan = document.createElement("span")
        landValueSpan.innerText = "Assessed Land Value: "
        landValueElm.appendChild(landValueSpan)
        landValueElm.append(json.assessed_land_value)
        let improvedValueElm = document.createElement("p")
        let improvedValueSpan = document.createElement("span")
        improvedValueSpan.innerText = "Assessed Improved Value: "
        improvedValueElm.appendChild(improvedValueSpan)
        improvedValueElm.append(json.assessed_improved_value)

        let ownerNameTwoElm = document.createElement("p")
        if (json.owner_name2 != "") {
            ownerNameTwoElm.innerText = json.owner_name2
        } else {
            ownerNameTwoElm.classList.add("hidden")
        }

        document.getElementById("searchOutput").appendChild(addressElm)
        document.getElementById("searchOutput").appendChild(ownerNameElm)
        document.getElementById("searchOutput").appendChild(landUseElm)
        document.getElementById("searchOutput").appendChild(effectiveDateElm)
        document.getElementById("searchOutput").appendChild(landValueElm)
        document.getElementById("searchOutput").appendChild(improvedValueElm)
        document.getElementById("searchOutput").appendChild(ownerNameTwoElm)

        search_input.value = json.full_address
        search_input.blur()
        searchUnFocus()
        updateMap(json.multipolygon)

        search_output_wrapper.classList.remove("empty")
    });
};

let map = L.map("map").setView([51.505, -0.09], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap",
}).addTo(map);

let latlngs = [
    ["39.277105911797", "-94.573555314885"],
    ["39.277129788807", "-94.573314917428"],
    ["39.277042649122", "-94.573300520356"],
    ["39.277042188595", "-94.573305170383"],
    ["39.277018793306", "-94.573540916807"],
    ["39.277105911797", "-94.573555314885"],
];
let polygon = L.polygon(latlngs, { color: "red" }).addTo(map);
map.fitBounds(polygon.getBounds());

function updateMap(polyString) {
    let polygon = L.polygon(polyString, { color: "red" }).addTo(map);

    map.fitBounds(polygon.getBounds());
}
