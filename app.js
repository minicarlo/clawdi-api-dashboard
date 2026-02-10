// API Usage Dashboard - Main Application

// Sample data structure (in real use, fetch from API_BUDGET.md or API)
const sampleData = {
    providers: [
        { name: 'NVIDIA', status: 'active', tokens: 2450000, cost: 0.00, model: 'kimi-k2.5', free: true },
        { name: 'OpenRouter', status: 'active', tokens: 890000, cost: 0.00, model: 'deepseek-chat', free: true },
        { name: 'GROQ', status: 'active', tokens: 450000, cost: 0.00, model: 'llama-3.3-70b', free: true },
        { name: 'Moonshot', status: 'active', tokens: 320000, cost: 1.85, model: 'kimi-k2.5', free: false },
        { name: 'OpenAI', status: 'paused', tokens: 150000, cost: 3.20, model: 'gpt-4o', free: false },
        { name: 'Anthropic', status: 'standby', tokens: 50000, cost: 1.10, model: 'claude-sonnet', free: false }
    ],
    dailyTrend: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        tokens: [420000, 380000, 510000, 450000, 620000, 290000, 310000],
        costs: [0.45, 0.38, 0.52, 0.48, 0.65, 0.32, 0.35]
    }
};

// Chart instances
let trendChart, providerChart, tokensChart, costChart;

// Initialize dashboard
function initDashboard() {
    loadData();
    setupEventListeners();
}

// Load and display data
function loadData() {
    const data = sampleData;
    
    updateStats(data);
    updateTable(data.providers);
    initCharts(data);
}

// Update summary statistics
function updateStats(data) {
    const totalTokens = data.providers.reduce((sum, p) => sum + p.tokens, 0);
    const totalCost = data.providers.reduce((sum, p) => sum + p.cost, 0);
    const activeProviders = data.providers.filter(p => p.status === 'active').length;
    const avgCost = totalTokens > 0 ? (totalCost / (totalTokens / 1000000)).toFixed(2) : 0;
    
    document.getElementById('totalTokens').textContent = formatNumber(totalTokens);
    document.getElementById('totalCost').textContent = `$${totalCost.toFixed(2)}`;
    document.getElementById('activeProviders').textContent = activeProviders;
    document.getElementById('avgCost').textContent = `$${avgCost}`;
}

// Update provider table
function updateTable(providers) {
    const tbody = document.getElementById('providerTableBody');
    tbody.innerHTML = providers.map(p => `
        <tr>
            <td><strong>${p.name}</strong></td>
            <td><span class="status-badge ${getStatusClass(p)}">${p.status}</span></td>
            <td>${formatNumber(p.tokens)}</td>
            <td>$${p.cost.toFixed(2)}</td>
            <td>${p.model}</td>
        </tr>
    `).join('');
}

// Get status badge class
function getStatusClass(provider) {
    if (provider.free) return 'status-free';
    if (provider.status === 'active') return 'status-active';
    return 'status-paused';
}

// Format large numbers
function formatNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
}

// Initialize all charts
function initCharts(data) {
    initTrendChart(data.dailyTrend);
    initProviderChart(data.providers);
    initTokensChart(data.providers);
    initCostChart(data.providers);
}

// Daily trend line chart
function initTrendChart(trendData) {
    const ctx = document.getElementById('trendChart').getContext('2d');
    trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: trendData.labels,
            datasets: [{
                label: 'Tokens',
                data: trendData.tokens,
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: '#e4e4f0' } }
            },
            scales: {
                y: {
                    ticks: { color: '#a0a0b8', callback: v => formatNumber(v) },
                    grid: { color: '#2a2a45' }
                },
                x: {
                    ticks: { color: '#a0a0b8' },
                    grid: { color: '#2a2a45' }
                }
            }
        }
    });
}

// Provider breakdown pie chart
function initProviderChart(providers) {
    const ctx = document.getElementById('providerChart').getContext('2d');
    const activeProviders = providers.filter(p => p.tokens > 0);
    
    providerChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: activeProviders.map(p => p.name),
            datasets: [{
                data: activeProviders.map(p => p.tokens),
                backgroundColor: ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { 
                    position: 'bottom',
                    labels: { color: '#e4e4f0', padding: 20 }
                }
            }
        }
    });
}

// Tokens by provider bar chart
function initTokensChart(providers) {
    const ctx = document.getElementById('tokensChart').getContext('2d');
    
    tokensChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: providers.map(p => p.name),
            datasets: [{
                label: 'Tokens Used',
                data: providers.map(p => p.tokens),
                backgroundColor: providers.map(p => p.free ? '#10b981' : '#6366f1')
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    ticks: { color: '#a0a0b8', callback: v => formatNumber(v) },
                    grid: { color: '#2a2a45' }
                },
                x: {
                    ticks: { color: '#a0a0b8' },
                    grid: { display: false }
                }
            }
        }
    });
}

// Cost analysis chart
function initCostChart(providers) {
    const ctx = document.getElementById('costChart').getContext('2d');
    const paidProviders = providers.filter(p => p.cost > 0);
    
    costChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: [...paidProviders.map(p => p.name), 'FREE Tiers'],
            datasets: [{
                label: 'Cost ($)',
                data: [...paidProviders.map(p => p.cost), 0],
                backgroundColor: [...paidProviders.map(() => '#ef4444'), '#10b981']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    ticks: { color: '#a0a0b8', callback: v => '$' + v },
                    grid: { color: '#2a2a45' }
                },
                x: {
                    ticks: { color: '#a0a4f0' },
                    grid: { display: false }
                }
            }
        }
    });
}

// Event listeners
function setupEventListeners() {
    document.getElementById('refreshBtn').addEventListener('click', () => {
        // Simulate refresh animation
        document.body.style.opacity = '0.7';
        setTimeout(() => {
            loadData();
            document.body.style.opacity = '1';
        }, 300);
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initDashboard);
