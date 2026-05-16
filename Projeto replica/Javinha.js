function validarLogin(){

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let emailCorreto = "pedro@gmail.com";
    let senhaCorreta = "123456";
    if(email === emailCorreto && senha === senhaCorreta){
        window.location.href = "Home.html";
    }else{
        alert("Email ou senha incorretos!");
    }
}