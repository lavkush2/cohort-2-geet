var h1 = document.querySelector('#h1');
var inc = document.querySelector('#button1');
var dec = document.querySelector('#button2');

var a =0;

inc.addEventListener('click',function(){
    a++;
    h1.innerHTML = a;
})

dec.addEventListener('click',function(){
    a--
    h1.innerHTML = a;
})