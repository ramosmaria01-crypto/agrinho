document.getElementById('calc-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede a página de recarregar

    // Pegando os valores inseridos pelo usuário
    const area = parseFloat(document.getElementById('area').value);
    const tipoIrrigacao = document.getElementById('irrigacao').value;
    
    const resultadoDiv = document.getElementById('resultado');
    const feedbackTexto = document.getElementById('feedback-texto');

    let consumoEstimado = 0;
    let mensagem = "";

    // Lógica matemática fictícia baseada no tipo de irrigação por hectare
    if (tipoIrrigacao === 'sulco') {
        consumoEstimado = area * 15000; // Litros por dia estimados
        mensagem = `<h3>⚠️ Alerta de Alto Consumo</h3>
                    <p>Sua propriedade consome cerca de <strong>${consumoEstimado.toLocaleString()} litros</strong> de água por dia.</p>
                    <p><strong>Recomendação:</strong> Mudar para o sistema de gotejamento pode reduzir esse consumo em até 60%, economizando recursos hídricos e energia elétrica.</p>`;
    } else if (tipoIrrigacao === 'aspersao') {
        consumoEstimado = area * 10000;
        mensagem = `<h3>📊 Consumo Moderado</h3>
                    <p>Seu consumo estimado é de <strong>${consumoEstimado.toLocaleString()} litros</strong> por dia.</p>
                    <p><strong>Dica Sustentável:</strong> Implementar sensores de umidade no solo junto à aspersão evita ligar os jatos em dias de chuva, otimizando o manejo.</p>`;
    } else if (tipoIrrigacao === 'gotejamento') {
        consumoEstimado = area * 4000;
        mensagem = `<h3>🌱 Excelente Manejo!</h3>
                    <p>Seu consumo é otimizado: aproximadamente <strong>${consumoEstimado.toLocaleString()} litros</strong> por dia.</p>
                    <p>Parabéns! O gotejamento direciona a água direto para a raiz, evitando a evaporação e protegendo o lençol freático.</p>`;
    }

    // Mostra o resultado na tela
    feedbackTexto.innerHTML = mensagem;
    resultadoDiv.classList.remove('hidden');
});