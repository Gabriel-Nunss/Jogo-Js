let listaDeNumerosSorteados = [];
let numeroLimite = 50;
let numeroAletorio = gerarNumero();
let tentativas = 1;
console.log(numeroAletorio);

function textoEmTela(tag, texto) {
  let campo = document.querySelector(tag);
  campo.innerHTML  = texto;
  responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2} )
}

function exibirMensagemInicial(){
  textoEmTela('h1', 'Jogo do Número Secreto'); 
  textoEmTela('p', 'Escolha um Número entre 1 e 50');
}

exibirMensagemInicial()

function gerarNumero(){
  let numeroEscolhido = parseInt(Math.random()*numeroLimite + 1);
  let quantidadeElementosDaLista = listaDeNumerosSorteados.length;
    
    if (quantidadeElementosDaLista == numeroLimite){
      listaDeNumerosSorteados = [];
    }
    
    if(listaDeNumerosSorteados.includes(numeroEscolhido)){
      return gerarNumero();
    }
    else {
      listaDeNumerosSorteados.push(numeroEscolhido);
      console.log(listaDeNumerosSorteados);
      return numeroEscolhido;
    }
}

function verificarChute(){
  let chute = document.querySelector("input").value;
    
    if(chute == numeroAletorio){
        textoEmTela('h1' , 'Acertou');
        let palavrasTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTry =  `Você acertou o número secreto em ${tentativas} ${palavrasTentativas}`;
        document.getElementById('reiniciar').removeAttribute('disabled');
        textoEmTela('p', `${mensagemTry}`);
    } else{ 
        if (chute > numeroAletorio)
            textoEmTela('p', 'Seu chute é maior que o número secreto');
     else{
            textoEmTela('p', 'Seu chute é menor que o número secreto');
        }
        tentativas++;
        limparCampo();
    }
    
}

function limparCampo(){
    chute = document.querySelector('input')
    chute.value = ''
}

function reiniciarJogo(){
        numeroAletorio = gerarNumero();
        limparCampo();
        tentativas = 1;
        exibirMensagemInicial();
        document.getElementById('reiniciar').setAttribute('disabled', true); 
}