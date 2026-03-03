var btn  = document.querySelector('#btn');
//var main = document.querySelector('#main');

btn.addEventListener('click',function(){
    var h1 = document.createElement('h1');
    var x = Math.random()*100;
    var y = Math.random()*100;
     
    var c1 = Math.floor(Math.random()*256);
    var c2 = Math.floor(Math.random()*256);
    var c3 = Math.floor(Math.random()*256);
    
    btn.style.position = "relative";
    btn.style.zIndex = "10";
    h1.style.position = 'absolute';
    h1.style.top = y+'%';
    h1.style.left = x+'%'
    h1.style.backgroundColor = `rgb(${c1},${c2},${c3})`;
    h1.innerHTML = 'kashmiri gaandu';
    main.appendChild(h1);
})