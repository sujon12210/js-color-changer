function changeColor(){
  const colors = ['#f87171', '#60a5fa', '#34d399', '#facc15'];
  const random = Math.floor(Math.random() * colors.length);
  document.body.style.background = colors[random];
}
