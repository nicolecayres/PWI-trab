function logar(){

    var email = document.getElementById('emailDigitado').value;
    var senha = document.getElementById('senhaDigitada').value;

    if(email =='admin@admin.com' &&  senha =='admin123'){
        alert('LOGIN OK - SEJA BEM VINDO')

}else{
    alert('USUARIO OU SENHA INCORRETOS!')
}
}