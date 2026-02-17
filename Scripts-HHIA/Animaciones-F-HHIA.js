window.addEventListener("scroll", ()=>{
  document.querySelectorAll("section").forEach(sec=>{
    if(sec.getBoundingClientRect().top < window.innerHeight - 100){
      sec.classList.add("visible");
    }
  });
});

window.addEventListener("load", ()=>{
  document.querySelectorAll("section").forEach(sec=>{
    sec.classList.add("visible");
  });
});

function mensaje(){
  alert("Orgullo Puma 💙💛");
}

window.addEventListener("scroll", function() {

    let elementos = document.querySelectorAll(".visible");

    elementos.forEach(function(el) {

        let posicion = el.getBoundingClientRect().top;
        let tamañoPantalla = window.innerHeight;

        if(posicion < tamañoPantalla - 100){
            el.classList.add("mostrar");
        }

    });

});

function mensaje(){
    alert("Orgullo Puma 💙💛");
}

