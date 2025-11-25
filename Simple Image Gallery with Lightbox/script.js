const gallery = [
  {
    img: "https://images.unsplash.com/photo-1719937206589-d13b6b008196?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8fHx8", 
    title: "Exploring the Beauty Through Lenses"
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1736520566943-78675ec3f42e?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "A Journey Through Captured Moments"
  },
  {
    img: "https://images.unsplash.com/photo-1735707370784-9b3e8dd9e8b1?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Images That Tell Their Story"
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1734545294056-9dbee090d3ab?q=80&w=1771&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Frozen Moments, Timeless Memories"
  },
  {
    img: "https://images.unsplash.com/photo-1736192326255-89d26db112c3?q=80&w=1936&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "A Glimpse Into Visual Artistry"
  },
  // Adding 15 additional fake images
  {
    img: "https://images.unsplash.com/photo-1736184722261-8e9a736dfeeb?q=80&w=1898&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Creative Vision in Focus"
  },
  {
    img: "https://images.unsplash.com/photo-1736238846797-4909f51a5284?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Art Through the Lens"
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1736520566761-2bcd5179460c?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Chasing Light and Shadows"
  },
  {
    img: "https://images.unsplash.com/photo-1736401762820-a114e32f0072?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "A Photographer’s Dream"
  },
  {
    img: "https://images.unsplash.com/photo-1736644772468-aacc3d6bde24?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Frozen in Time"
  },
  {
    img: "https://images.unsplash.com/photo-1736606355698-5efdb410fe93?q=80&w=1771&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Visual Storytelling"
  },
  {
    img: "https://images.unsplash.com/photo-1736641453591-af9acf37c28b?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Ephemeral Beauty"
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1736230781364-1642baa4cbf1?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Captured Eternity"
  },
  {
    img: "https://images.unsplash.com/photo-1719937206930-84afb0daf141?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Abstract Narratives"
  },
  {
    img: "https://images.unsplash.com/photo-1736608332755-d0a1be241cee?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Light Meets Art"
  },
  {
    img: "https://images.unsplash.com/photo-1735114238009-98b2ff206c98?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Colors of Nature"
  },
  {
    img: "https://images.unsplash.com/photo-1735122787856-3537228a5e96?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Beyond the Frame"
  },
  {
    img: "https://images.unsplash.com/photo-1735219141401-551a78fb1885?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Timeless Perspectives"
  },
  {
    img: "https://images.unsplash.com/photo-1735437653041-95370241f201?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Echoes of Light"
  },
  {
    img: "https://images.unsplash.com/photo-1735491428084-853fb91c09e7?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", 
    title: "Infinite Horizons"
  }
];


  let frame = document.querySelector(".frame");
  let body = document.querySelector("body")

var sum = ""
  gallery.forEach(function(elem,idx){

sum = sum + `
  <div class="upper-img">
    <img class="img-frame"   src="${elem.img}" alt="">
</div>
 
  
`
frame.innerHTML = sum

  })


  let images = document.querySelectorAll(".img-frame");
  let gallerydiv = document.querySelector(".gallery")

  images.forEach((elem, idx) => {
    elem.addEventListener("click", () => {
     
      let get = gallery[idx]

         let div = document.createElement("div")
         div.classList.add("box");
         
         div.style.backgroundImage = `url(${get.img})`
          
         let blur = gallerydiv.style.filter = "blur(5px)"


         body.appendChild(div)


div.addEventListener("click",function(){

  div.remove()
  gallerydiv.style.filter = 'none'

})



    });
  });





   



