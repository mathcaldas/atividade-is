// Fatores de conversão para cálculo da pegada de carbono (em kg CO2)
const CARBON_FACTORS = {
    internet: 0.006,      // kg CO2 por hora de navegação
    streaming: 0.0036,    // kg CO2 por hora de streaming
    email: 0.000004,      // kg CO2 por email enviado
    social: 0.005,        // kg CO2 por hora de redes sociais
    cloud: 0.0002         // kg CO2 por GB armazenado por dia
};

// Função principal para capturar o formulário
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('carbonForm');
    form.addEventListener('submit', handleFormSubmit);
});

// Função que processa o envio do formulário
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Capturar valores do formulário
    const formData = getFormData();
    
    // Calcular pegada de carbono
    const carbonFootprint = calculateCarbonFootprint(formData);
    
    // Exibir resultados
    displayResults(carbonFootprint);
}

// Função para capturar dados do formulário
function getFormData() {
    return {
        internet: parseFloat(document.getElementById('internet').value),
        streaming: parseFloat(document.getElementById('streaming').value),
        emails: parseInt(document.getElementById('emails').value),
        social: parseFloat(document.getElementById('social').value),
        cloud: parseFloat(document.getElementById('cloud').value)
    };
}

// Função principal de cálculo
function calculateCarbonFootprint(data) {
    const dailyFootprint = 
        (data.internet * CARBON_FACTORS.internet) +
        (data.streaming * CARBON_FACTORS.streaming) +
        (data.emails * CARBON_FACTORS.email) +
        (data.social * CARBON_FACTORS.social) +
        (data.cloud * CARBON_FACTORS.cloud);
    
    return {
        daily: dailyFootprint,
        monthly: dailyFootprint * 30,
        yearly: dailyFootprint * 365
    };
}

// Função para exibir resultados
function displayResults(footprint) {
    document.getElementById('userFootprint').innerHTML = `
        <strong>Diário:</strong> ${footprint.daily.toFixed(4)} kg CO2<br>
        <strong>Mensal:</strong> ${footprint.monthly.toFixed(2)} kg CO2<br>
        <strong>Anual:</strong> ${footprint.yearly.toFixed(1)} kg CO2
    `;
    
    document.getElementById('results').style.display = 'block';
    
    // Rolar para os resultados
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}