function gerarSenha() {
    const tamanho = document.getElementById("tamanho").value;
    const maiusculas = document.getElementById("maiusculas").checked;
    const minusculas = document.getElementById("minusculas").checked;
    const numeros = document.getElementById("numeros").checked;
    const simbolos = document.getElementById("simbolos").checked;
  
    const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";
    const numerosStr = "0123456789";
    const simbolosStr = "!@#$%&*";
  
    let caracteres = "";
  
    if (maiusculas) caracteres += letrasMaiusculas;
    if (minusculas) caracteres += letrasMinusculas;
    if (numeros) caracteres += numerosStr;
    if (simbolos) caracteres += simbolosStr;
  
    if (caracteres === "") {
      alert("Selecione pelo menos uma opção!");
      return;
    }
  
    let senha = "";
  
    for (let i = 0; i < tamanho; i++) {
      senha += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
    }
  
    document.getElementById("senha").value = senha;
  }
  
  function copiarSenha() {
    const campo = document.getElementById("senha");
    campo.select();
    document.execCommand("copy");
    alert("Senha copiada!");
  }