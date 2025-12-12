// Exemplo simples de interatividade
// Função para simular uma ação ao clicar nos botões de plano
function handlePlanClick(event) {
    event.preventDefault(); // Impede o link de navegar para #
    alert('Parabéns! Sua matrícula foi solicitada. Entraremos em contato em breve.');
}

// Adiciona o evento de clique a todos os botões de plano
document.addEventListener('DOMContentLoaded', (event) => {
    const planButtons = document.querySelectorAll('.plan-cta');
    planButtons.forEach(button => {
        button.addEventListener('click', handlePlanClick);
    });
});

// Adiciona um evento ao botão principal de agendamento de aula experimental
const experimentalButton = document.querySelector('.cta-button');
experimentalButton.addEventListener('click', () => {
    alert('Aula experimental agendada! Aguardamos você!');
});
