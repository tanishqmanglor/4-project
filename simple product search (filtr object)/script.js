const products = [
  {
    img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6341/6341353_sd.jpg",
    price: "$799",
    name: "iPhone 11",
  },
  {
    img: "https://m.xcite.com/media/catalog/product//i/p/iphone_14_pro_-_silver_1_1_1.jpg",
    price: "$899",
    name: "iPhone 14 Pro",
  },
  {
    img: "https://fscl01.fonpit.de/userfiles/7446224/image/samsung-galaxy-s22-series/nextpit-samsung-galaxy-s22-lineup-clr2.jpg",
    price: "$599",
    name: "Samsung Galaxy S22",
  },
  {
    img: "https://th.bing.com/th/id/OIP.P_TYxIVH0Gj3U44lf2zgdQAAAA?rs=1&pid=ImgDetMain",
    price: "$999",
    name: "Samsung Galaxy S23 Ultra",
  },
  {
    img: "https://th.bing.com/th/id/OIP.gNRCvzs0SeKP2rIMva9QdQHaEH?rs=1&pid=ImgDetMain",
    price: "$499",
    name: "Google Pixel 7",
  },
  {
    img: "https://media.wired.com/photos/6453efc6daed59ebbf4608a7/master/w_2560%2Cc_limit/Google-Pixel-Fold-News-Gear.jpg",
    price: "$899",
    name: "Google Pixel Fold",
  },
  {
    img: "https://sm.mashable.com/mashable_me/seo/default/iphone-se-4-mashable_9316.jpg",
    price: "$699",
    name: "iPhone SE",
  },
  {
    img: "https://cdn.mos.cms.futurecdn.net/P44nHeStnNEhmsnrmaazEG-1200-80.jpg",
    price: "$1099",
    name: "Samsung Galaxy Z Fold 5",
  },
  {
    img: "https://th.bing.com/th/id/OIP.xC9OJbFgolKfKEVpL-6jagHaEK?rs=1&pid=ImgDetMain",
    price: "$349",
    name: "Google Pixel 6a",
  },
  {
    img: "https://149426355.v2.pressablecdn.com/wp-content/uploads/2023/10/iphone-15-6c.jpg",
    price: "$1199",
    name: "iPhone 15 Pro Max",
  },
  // Additional 20 products
  {
    img: "https://th.bing.com/th/id/OIP.g-5Hm2jiR_BWqezqjhY_XgHaHa?rs=1&pid=ImgDetMain",
    price: "$749",
    name: "OnePlus 9",
  },
  {
    img: "https://images.samsung.com/is/image/samsung/assets/uk/2201/preorder/1_image_carousel/2_group_kv2/S21FE_Carousel_GroupKV2_MO.jpg",
    price: "$699",
    name: "Samsung Galaxy S21 FE",
  },
  {
    img: "https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_720,h_720/https://phonescounter.com/wp-content/uploads/2019/10/Galaxy-Note-20Note-20-Ultra.jpg",
    price: "$950",
    name: "Samsung Galaxy Note 20",
  },
  {
    img: "https://th.bing.com/th/id/OIP.DV9jLligZ3mNNaY3fPNAKAHaFD?rs=1&pid=ImgDetMain",
    price: "$499",
    name: "Nokia 8.3 5G",
  },
  {
    img: "https://www.dailypioneer.com/uploads/2021/story/images/big/apple-unveils-iphone-12--12-mini-in-purple-finish-2021-04-21.jpg",
    price: "$799",
    name: "iPhone 12",
  },
  {
    img: "https://top10smartfonov.ru/wp-content/uploads/2020/10/iphone-12-pro-max-graphite-hero.png",
    price: "$999",
    name: "iPhone 12 Pro",
  },
  {
    img: "https://www.bhphotovideo.com/explora/sites/default/files/7-Color.png",
    price: "$1299",
    name: "MacBook Pro 13-inch",
  },
  {
    img: "https://images.prestigeonline.com/wp-content/uploads/sites/8/2022/03/19174814/apple-ipad-air-hero_screen.png",
    price: "$799",
    name: "iPad Air",
  },
  {
    img: "https://th.bing.com/th/id/OIP.CPA7n1ABvTioij_giAI6jQHaGY?rs=1&pid=ImgDetMain",
    price: "$1499",
    name: "Apple Watch Series 7",
  },
  {
    img: "https://th.bing.com/th/id/OIP.OM5FhT9gzK5uOhHamTvWIQHaFp?rs=1&pid=ImgDetMain",
    price: "$499",
    name: "HTC Desire 21 Pro 5G",
  },
  {
    img: "https://www.chooseyourmobile.com/wp-content/uploads/2021/03/Realme-GT-5G-All-Colors-1024x682.jpg",
    price: "$799",
    name: "Realme GT",
  },
  {
    img: "https://img.tatacliq.com/images/i7/437Wx649H/MP000000009130518_437Wx649H_202103210009241.jpeg",
    price: "$399",
    name: "Oppo F19 5G",
  },
  {
    img: "https://static.independent.co.uk/2021/08/20/12/Samsung%20Fold%20review%20copy.jpg",
    price: "$1399",
    name: "Motorola Razr 2020",
  },
  {
    img: "https://m.media-amazon.com/images/I/71MFE2UY6-L.jpg",
    price: "$1799",
    name: "Samsung Galaxy Z Fold 3",
  },
  {
    img: "https://uk.static.webuy.com/product_images/Phones/Phones%20Android/SSONXPE1IV256GPUNLA_l.jpg",
    price: "$799",
    name: "Sony Xperia 1 II",
  },
  {
    img: "https://th.bing.com/th/id/OIP.ZZ9MNkyu2qXS8KSNSe1BsAHaFh?rs=1&pid=ImgDetMain",
    price: "$599",
    name: "Sony Xperia 10 II",
  },
  {
    img: "https://th.bing.com/th/id/OIP.lDfkitITPRMAygppl7SHfgHaE6?rs=1&pid=ImgDetMain",
    price: "$1099",
    name: "Huawei Mate 40 Pro",
  },
  {
    img: "https://cdn.mos.cms.futurecdn.net/sYfASKVzUWmijPZJVB5AF9.png",
    price: "$549",
    name: "Samsung Galaxy A72",
  },
  {
    img: "https://www.gizmochina.com/wp-content/uploads/2020/04/LG-VELVET.jpg",
    price: "$429",
    name: "LG Velvet",
  },
  {
    img: "https://www.igyaan.in/wp-content/uploads/2020/04/Oneplus-8-Pro-black-.jpg",
    price: "$899",
    name: "OnePlus 8 Pro",
  },
  {
    img: "https://th.bing.com/th/id/OIP.PxNADFuECPii0APvvZZdowHaHa?rs=1&pid=ImgDetMain",
    price: "$399",
    name: "Honor 9X Pro",
  },
  {
    img: "https://i5.walmartimages.com/asr/4628b704-6746-48b8-97c4-f668e0b5d8e5.820d13e60b5eb3e770bc7249baaf81a4.jpeg",
    price: "$329",
    name: "Xiaomi Redmi Note 10 Pro",
  },
  {
    img: "https://th.bing.com/th/id/OIP.67IkFWoxsJ_QHEfPKbNq_AHaHa?rs=1&pid=ImgDetMain",
    price: "$1099",
    name: "Samsung Galaxy Z Flip 3",
  },
];

  


var prod = document.querySelector(".product-card")
var search = document.querySelector(".ser")

 var sum = ""


 
 products.forEach(function(elem,idx){

sum = sum + `  <div class="product"> 
        <img src="${elem.img}" alt="">
        
        <h1> ${elem.name} </h1>
         <h2> ${elem.price} </h2>  
    
    </div>  `




 })

 prod.innerHTML = sum ;


search.addEventListener("input",function(elem){

  // ham ne text ke roof mai input ko select kar liya hai
const text = elem.target.value.toLowerCase();

// here we are selecting product to get all product element like 1st product1 then product2 .....
const product = document.querySelectorAll(".product");

product.forEach(function(product){


  // dynamicly selected  h1  in html text to show a name in input with the help of textcontent show a innner text in html text
const name = product.querySelector("h1").textContent.toLowerCase();

if(name.includes(text)){

product.style.display= "block" // show a sussetion in screen


}
else{

  product.style.display = "none"// hideing a sussestion in screen
}



})



console.log(text);




})