const botaoCorte = document.getElementById("selecionar-corte")

botaoCorte.addEventListener("click", function (){
    console.log("clicou");
    selecao.textContent = ("Serviço selecionado: Corte masculino — R$\u00A040,00.");
    mensagemAgendamento.textContent = "Olá! Gostaria de agendar um corte.";
});

const selecao = document.getElementById("selecao");

const botaoBarba = document.getElementById("selecionar-barba")

botaoBarba.addEventListener("click", function (){
    console.log("clicou");
    selecao.textContent = ("Serviço selecionado: Barba — R$\u00A030,00");
    mensagemAgendamento.textContent = "Olá! Gostaria de agendar uma barba.";
});

const botaoCorteBarba = document.getElementById("selecionar-corte-e-barba")

botaoCorteBarba.addEventListener("click", function (){
    console.log("clicou");
    selecao.textContent = ("Serviço selecionado: Corte e Barba — R$\u00A070,00");
    mensagemAgendamento.textContent = "Olá! Gostaria de agendar corte e barba.";
});

const mensagemAgendamento = document.getElementById("mensagem-agendamento");


