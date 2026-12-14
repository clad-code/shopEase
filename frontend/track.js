const demoText = document.querySelector(".demo-text")
demoText.addEventListener("click",toggleOrderState)
const mockOrders = [
    { 
        id: "#10942", 
        date: "Dec 14, 2026", 
        status: "In Transit", 
        statusCode: "transit", 
        eta: "Dec 18, 2026", 
        carrier: "FedEx SmartPost", 
        progressWidth: "66%" 
    },
    { 
        id: "#10811", 
        date: "Nov 28, 2026", 
        status: "Delivered", 
        statusCode: "delivered", 
        eta: "Delivered", 
        carrier: "DHL Express", 
        progressWidth: "100%" 
    }
];

let hasOrdersState = true;

// 2. Render Table Rows
function renderTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = "";

    mockOrders.forEach(order => {
        const badgeClass = order.statusCode === 'transit' ? 'badge-transit' : 'badge-delivered';
        const actionText = order.statusCode === 'transit' ? 'Track' : 'View Details';
        
        const row = `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td>${order.date}</td>
                <td><span class="badge ${badgeClass}">${order.status}</span></td>
                <td><button class="btn-link" onclick="updateActiveTracker('${order.id}')">${actionText}</button></td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// 3. Dynamic Tracking Logic (Updates timeline visually depending on selected order)
function updateActiveTracker(orderId) {
    const order = mockOrders.find(o => o.id === orderId);
    if (!order) return;

    // Update labels
    document.getElementById('activeOrderLabel').innerText = `Active Item: Order ${order.id}`;
    document.getElementById('etaLabel').innerText = order.eta;
    document.getElementById('carrierLabel').innerText = order.carrier;
    document.getElementById('mapGraphic').innerText = `📍 Live Map Route for ${order.id}`;

    // Reset step CSS classes
    const steps = ['step-placed', 'step-shipped', 'step-transit', 'step-delivered'];
    steps.forEach(id => document.getElementById(id).className = 'step');

    // Apply progress styling
    const progressBar = document.getElementById('progressBar');
    
    if (order.statusCode === 'transit') {
        if (window.innerWidth <= 768) {
            progressBar.style.width = "4px";
            progressBar.style.height = "66%";
        } else {
            progressBar.style.width = "66%";
            progressBar.style.height = "4px";
        }
        document.getElementById('step-placed').classList.add('completed');
        document.getElementById('step-shipped').classList.add('completed');
        document.getElementById('step-transit').classList.add('active');
    } else if (order.statusCode === 'delivered') {
        if (window.innerWidth <= 768) {
            progressBar.style.width = "4px";
            progressBar.style.height = "100%";
        } else {
            progressBar.style.width = "100%";
            progressBar.style.height = "4px";
        }
        document.getElementById('step-placed').classList.add('completed');
        document.getElementById('step-shipped').classList.add('completed');
        document.getElementById('step-transit').classList.add('completed');
        document.getElementById('step-delivered').classList.add('completed');
    }
}

// 4. Toggle Handler for Demoing the Empty Table State
function toggleOrderState() {
    

    const tableWrapper = document.getElementById('ordersTableWrapper');
    const emptyWrapper = document.getElementById('emptyStateWrapper');
    const trackingSection = document.getElementById('trackingSection');
    const toggleBtn = document.getElementById('toggleStateBtn');
    window.location.href = "index.html"
}

// App Initialization
window.onload = () => {
    renderTable();
    updateActiveTracker("#10942"); // Default view set to first order
};

// Handle timeline scaling if user resizes window while testing
window.onresize = () => {
    const activeLabel = document.getElementById('activeOrderLabel').innerText;
    const currentId = activeLabel.includes("#10811") ? "#10811" : "#10942";
    if (hasOrdersState) {
        updateActiveTracker(currentId);
    }
};
