// Alerta simples ao clicar no botão de teste
function mostrarAlerta() {
    alert("Obrigado pelo interesse! Nossa equipe entrará em contato para liberar seu teste grátis.");
}

// Altera o conteúdo explicativo com base no botão clicado
function mudarRecurso(tipo) {
    const painel = document.getElementById("painel-recurso");
    
    if (tipo === 'producao') {
        painel.innerHTML = "<strong>🌾 Produção Agrícola:</strong> Mapeamento de talhões, previsão de safra, histórico de insumos aplicados e calendário de manejo fitossanitário.";
    } else if (tipo === 'financeiro') {
        painel.innerHTML = "<strong>💰 Gestão Financeira:</strong> Fluxo de caixa, emissão de Nota Fiscal Eletrônica do Produtor (NFP-e), livro caixa digital (LCDPR) e custos por hectare.";
    } else if (tipo === 'rebanho') {
        painel.innerHTML = "<strong>🐄 Pecuária de Corte:</strong> Controle de ganho de peso individual (GMD), rastreabilidade de brincos, manejo sanitário e controle de estoque de ração.";
    }
}
