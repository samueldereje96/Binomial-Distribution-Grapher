const nSlider = document.getElementById('trials');
const pSlider = document.getElementById('prob');
const nValue = document.getElementById('n-value');
const pValue = document.getElementById('p-value');

const ctx = document.getElementById('binomialChart').getContext('2d');

// Function to calculate binomial coefficient (n choose k)
function binomialCoeff(n, k) {
    if (k > n) return 0;
    if (k === 0 || k === n) return 1;
    let res = 1;
    for (let i = 1; i <= k; i++) {
        res *= (n - i + 1) / i;
    }
    return res;
}

// Function to calculate binomial probability mass function
function binomialPMF(n, p) {
    const probabilities = [];
    for (let k = 0; k <= n; k++) {
        const prob = binomialCoeff(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
        probabilities.push(prob);
    }
    return probabilities;
}

// Initial Chart setup
let chart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: Array.from({length: 11}, (_, i) => i),
        datasets: [{
            label: 'P(X = k)',
            data: binomialPMF(10, 0.5),
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            borderColor: 'rgba(0, 0, 0, 1)',
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Number of Successes (k)'
                }
            },
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: 'Probability'
                }
            }
        }
    }
});

// Function to update the chart
function updateChart() {
    const n = parseInt(nSlider.value);
    const p = parseFloat(pSlider.value);

    nValue.textContent = n;
    pValue.textContent = p.toFixed(2);

    chart.data.labels = Array.from({length: n + 1}, (_, i) => i);
    chart.data.datasets[0].data = binomialPMF(n, p);
    chart.update();
}

// Listen for slider changes
nSlider.addEventListener('input', updateChart);
pSlider.addEventListener('input', updateChart);
