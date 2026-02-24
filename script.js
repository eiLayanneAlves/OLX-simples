let anuncios = JSON.parse(localStorage.getItem("anuncios")) || [];

function abrirFormulario(){
document.getElementById("formulario").classList.remove("hidden");
}

function fecharFormulario(){
document.getElementById("formulario").classList.add("hidden");
}

function salvarAnuncio(){

let titulo = document.getElementById("titulo").value;
let preco = document.getElementById("preco").value;
let imagem = document.getElementById("imagem").value;
let descricao = document.getElementById("descricao").value;

if(titulo === "" || preco === ""){
alert("Preencha os campos obrigatórios");
return;
}

let anuncio = {
titulo,
preco,
imagem,
descricao
};

anuncios.push(anuncio);

localStorage.setItem("anuncios", JSON.stringify(anuncios));

fecharFormulario();

mostrarAnuncios();
}

function mostrarAnuncios(){

let lista = document.getElementById("lista");

lista.innerHTML = "";

anuncios.forEach((a, index)=>{

lista.innerHTML += `
<div class="card">
<img src="${a.imagem || 'https://via.placeholder.com/200'}">
<h3>${a.titulo}</h3>
<p>R$ ${a.preco}</p>
<p>${a.descricao}</p>
<button onclick="deletar(${index})">Excluir</button>
</div>
`;

});

}

function deletar(index){

anuncios.splice(index,1);

localStorage.setItem("anuncios", JSON.stringify(anuncios));

mostrarAnuncios();

}

mostrarAnuncios();
