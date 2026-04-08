// Initialize Lucide icons
lucide.createIcons();

// State variables
let selectedLocation = '';
let selectedBedrooms = '';
let selectedBathrooms = '';
let sqftValue = '';

// Elements
const locationTrigger = document.getElementById('location-trigger');
const locationMenu = document.getElementById('location-menu');
const locationValueText = document.getElementById('location-value');
const sqftInput = document.getElementById('sqft-input');
const predictBtn = document.getElementById('predict-btn');

const stateInitial = document.getElementById('state-initial');
const stateCalculating = document.getElementById('state-calculating');
const stateFinal = document.getElementById('state-final');
const resultPrice = document.getElementById('result-price');
const resultSqftPrice = document.getElementById('result-sqft-price');

// Validation
function validateForm() {
    const isValid = selectedLocation && selectedBedrooms && selectedBathrooms && sqftValue;
    predictBtn.disabled = !isValid;
}

// Dropdown toggle
locationTrigger.addEventListener('click', () => {
    locationMenu.classList.toggle('show');
    locationTrigger.classList.toggle('open');
});

// Close dropdown on outside click
document.addEventListener('click', (e) => {
    if (!locationTrigger.contains(e.target) && !locationMenu.contains(e.target)) {
        locationMenu.classList.remove('show');
        locationTrigger.classList.remove('open');
    }
});

// Load locations from backend
function loadLocations() {
    
    var url = "/api/get_location_names";

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data && data.locations) {
                locationMenu.innerHTML = '';

                data.locations.forEach(loc => {
                    const btn = document.createElement('button');
                    btn.className = 'dropdown-item';
                    btn.textContent = loc;

                    btn.addEventListener('click', () => {
                        selectedLocation = loc;
                        locationValueText.textContent = loc;

                        locationTrigger.classList.remove('placeholder');
                        locationTrigger.classList.add('selected');

                        // Mark selected item
                        locationMenu.querySelectorAll('.dropdown-item').forEach(b => b.classList.remove('selected'));
                        btn.classList.add('selected');

                        locationMenu.classList.remove('show');
                        locationTrigger.classList.remove('open');
                        validateForm();
                    });

                    locationMenu.appendChild(btn);
                });
            }
        })
        .catch(err => {
            console.error("Location load error:", err);
            locationMenu.innerHTML = '<div style="padding:1rem;text-align:center;opacity:0.5;font-size:0.875rem;">Failed to load locations</div>';
        });
}

// Segmented controls
function setupSegmentedControl(controlId, callback) {
    const control = document.getElementById(controlId);

    control.querySelectorAll('.segment-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            control.querySelectorAll('.segment-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            callback(btn.dataset.value);
            validateForm();
        });
    });
}

setupSegmentedControl('bedrooms-control', val => selectedBedrooms = val);
setupSegmentedControl('bathrooms-control', val => selectedBathrooms = val);

// Sqft input
sqftInput.addEventListener('input', (e) => {
    sqftValue = e.target.value;
    validateForm();
});

// Predict price
predictBtn.addEventListener('click', () => {

    // Switch to calculating state
    stateInitial.classList.remove('active');
    stateFinal.classList.remove('active');
    stateCalculating.classList.add('active');

    var url = "/api/predict_home_price";

    fetch(url, {
        method: 'POST',
        body: new URLSearchParams({
            total_sqft: parseFloat(sqftValue),
            bhk: parseInt(selectedBedrooms),
            bath: parseInt(selectedBathrooms),
            location: selectedLocation
        })
    })
    .then(response => response.json())
    .then(data => {
        const price = data.estimated_price;

        stateCalculating.classList.remove('active');
        stateFinal.classList.add('active');

        // Display price (same format as old UI)
        resultPrice.textContent = price + " Lakh";

        // Bonus: price per sqft
        const perSqft = ((price * 100000) / parseFloat(sqftValue)).toFixed(0);
        resultSqftPrice.textContent = "₹" + parseInt(perSqft).toLocaleString('en-IN') + " /sqft";
    })
    .catch(err => {
        console.error("Prediction error:", err);
        alert("Error predicting price. Please try again.");

        stateCalculating.classList.remove('active');
        stateInitial.classList.add('active');
    });
});

// Init on page load
window.onload = loadLocations;