function abrirFoto(src){
  document.getElementById('fotoGrande').src = src;
  document.getElementById('visor').style.display = 'flex';
}
function cerrarFoto(){
  document.getElementById('visor').style.display = 'none';
}
function meGusta(boton){
  let num = boton.querySelector('span');
  num.textContent = parseInt(num.textContent) + 1;
  boton.textContent = '🎃 ¡Gracias! Me gusta 👍 ' + num.textContent;
  boton.style.background = '#FF6D00';
}