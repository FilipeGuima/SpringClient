import './styles/main.scss'
import 'bootstrap'

const API_BASE = 'http://localhost:8080/api'

// --- SPA Navigation ---
const navSearch = document.getElementById('nav-search')
const navAdd = document.getElementById('nav-add')
const sectionSearch = document.getElementById('section-search')
const sectionAdd = document.getElementById('section-add')

function showSection(section) {
    sectionSearch.style.display = 'none'
    sectionAdd.style.display = 'none'
    section.style.display = 'block'

    navSearch.classList.toggle('active', section === sectionSearch)
    navAdd.classList.toggle('active', section === sectionAdd)
}

navSearch.addEventListener('click', (e) => {
    e.preventDefault()
    showSection(sectionSearch)
})

navAdd.addEventListener('click', (e) => {
    e.preventDefault()
    showSection(sectionAdd)
})

// --- Search Customers ---
const searchName = document.getElementById('search-name')
const searchEmail = document.getElementById('search-email')
const searchResults = document.getElementById('search-results')
let debounceTimer

const fetchCustomers = async () => {
    const name = searchName.value.trim()
    const email = searchEmail.value.trim()

    const params = new URLSearchParams()
    if (name) {
        params.append('name', name)
    }
    if (email) {
        params.append('email', email)
    }

    try {
        const response = await fetch(`${API_BASE}/customers?${params}`, {
            headers: { Accept: 'application/json' }
        })

        if (!response.ok) {
            searchResults.innerHTML = '<p class="no-results">An error occurred while searching.</p>'
            return
        }

        const customers = await response.json()

        if (customers.length === 0) {
            searchResults.innerHTML = '<p class="no-results">No customers found.</p>'
            return
        }

        let html = `
            <table class="table table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>`

        for (const c of customers) {
            html += `
                    <tr>
                        <td>${c.id}</td>
                        <td>${c.firstName} ${c.lastName}</td>
                        <td>${c.email}</td>
                    </tr>`
        }

        html += `
                </tbody>
            </table>`

        searchResults.innerHTML = html
    } catch {
        searchResults.innerHTML = '<p class="no-results">Could not connect to the server.</p>'
    }
}

const debounceFetch = () => {
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(fetchCustomers, 300)
}

searchName.addEventListener('input', debounceFetch)
searchEmail.addEventListener('input', debounceFetch)

fetchCustomers()

// --- Add Menu Item ---
const addForm = document.getElementById('add-form')
const addResult = document.getElementById('add-result')
const menuItemsList = document.getElementById('menu-items-list')

const fetchMenuItems = async () => {
    try {
        const response = await fetch(`${API_BASE}/menu-items`, {
            headers: { Accept: 'application/json' }
        })

        if (!response.ok) {
            menuItemsList.innerHTML = '<p class="text-danger">Failed to load menu items.</p>'
            return
        }

        const items = await response.json()

        if (items.length === 0) {
            menuItemsList.innerHTML = '<p class="text-muted">No menu items yet.</p>'
            return
        }

        let html = `
            <table class="table table-striped">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Calories</th>
                        <th>Type</th>
                    </tr>
                </thead>
                <tbody>`

        for (const item of items) {
            html += `
                    <tr>
                        <td>${item.name}</td>
                        <td>€${item.price.toFixed(2)}</td>
                        <td>${item.calories}</td>
                        <td>${item.itemType}</td>
                    </tr>`
        }

        html += `
                </tbody>
            </table>`

        menuItemsList.innerHTML = html
    } catch {
        menuItemsList.innerHTML = '<p class="text-danger">Could not connect to the server.</p>'
    }
}

fetchMenuItems()

addForm.addEventListener('submit', async (e) => {
    e.preventDefault()

    const menuItem = {
        name: document.getElementById('item-name').value.trim(),
        price: parseFloat(document.getElementById('item-price').value),
        calories: parseInt(document.getElementById('item-calories').value),
        itemType: document.getElementById('item-type').value
    }

    try {
        const response = await fetch(`${API_BASE}/menu-items`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(menuItem)
        })

        if (response.ok) {
            const created = await response.json()
            addResult.innerHTML = `<p class="success-message">Menu item "${created.name}" added successfully!</p>`
            addForm.reset()
            await fetchMenuItems()
        } else {
            const error = await response.text()
            addResult.innerHTML = `<p class="error-message">Failed to add menu item. ${error}</p>`
        }
    } catch {
        addResult.innerHTML = '<p class="error-message">Could not connect to the server.</p>'
    }
})
