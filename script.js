const swiper = new Swiper('.swiper', {

    // Optional parameters
    direction: 'horizontal',
    loop: true,
    slidesPerView: 1,
    centeredSlides: true,
    spaceBetween: 30,
    
    breakpoints:{
        768:{
            slidesPerView:2,
        },
        1024:{
            slidesPerView:3,
        }
    },
    // If we need pagination
    pagination: {
      el: '.swiper-pagination',
    },
  
    // Navigation arrows
   
  
    // And if we need scrollbar
    scrollbar: {
      el: '.swiper-scrollbar',
    },
    autoplay:{
        delay:3000,
        disableOnInteraction: false,
        
     }
  });


const fullImgBox = document.getElementById("fullImgBox");
const fullImg = document.getElementById("fullImg");

function openFullImg(pic){
    fullImgBox.style.display = "flex";
    fullImg.src = pic;
}

function closeFullImg(){
    fullImgBox.style.display = "none"
};



const input = document.querySelector(".hamburgerInput");
const menu = document.querySelector(".hamburgerMenu");
const zruseni = document.querySelector(".zruseni");
const links = document.querySelectorAll(".hamburger-link");

input.addEventListener("click",()=>{
    menu.classList.toggle("active");
});

zruseni.addEventListener("click",()=>{
    menu.classList.toggle("active")
});

links.forEach((item)=>{
    item.addEventListener("click",()=>{
        menu.classList.toggle("active");
    })
});


const header = document.getElementById("header");
const linky = document.querySelectorAll(".nav-link");
const nahoru = document.querySelector(".nahoru");
const cer = document.querySelectorAll(".cer");
const scroll=()=>{
    if(window.scrollY>=50){
        header.classList.add("scroll");
        linky.forEach((item)=>{
            item.classList.add("black-color");
        });
        nahoru.classList.add("display");
       
        
    }
    else{
        header.classList.remove("scroll");
        linky.forEach((item)=>{
            item.classList.remove("black-color")
        });
        nahoru.classList.remove("display");
       
       
    }
};

window.addEventListener("scroll",scroll);




const sections = document.querySelectorAll(".sekce");

const callback = (entries,observer)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add("animation");
            observer.unobserve(entry.target);
        }
    })
};

const observer = new IntersectionObserver(callback);

sections.forEach((sekce)=>{
    observer.observe(sekce)
});







function aktualizujOteviraciDobu() {
    const statusDiv = document.getElementById("status-otevreno");
    if (!statusDiv) return;

    const ted = new Date();
    const den = ted.getDay(); // 0 = Neděle, 1 = Pondělí, ..., 6 = Sobota
    const hodina = ted.getHours();

    // Nastavení: Pondělí (1) až Pátek (5), od 9 do 17 hodin
    const jeVsedniDen = den >= 1 && den <= 7;
    const jeOtevreno = jeVsedniDen && hodina >= 0 && hodina < 24;

    if (jeOtevreno) {
        statusDiv.innerHTML = `<span class="tecka tecka--zelena"></span> Právě máme otevřeno – stavte se!`;
        statusDiv.style.color = "rgb(35, 223, 35)";
    } else {
        statusDiv.innerHTML = `<span class="tecka tecka--cervena"></span> Aktuálně máme zavřeno`;
        statusDiv.style.color = "#ff4a4a";
    }
}

// Spustit hned po načtení
aktualizujOteviraciDobu();




// FAQ Akordeon - hladké otevírání
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        const answer = faqItem.querySelector('.faq-answer');

        // Pokud je už otevřená, zavři ji
        if (faqItem.classList.contains('active')) {
            faqItem.classList.remove('active');
            answer.style.maxHeight = null;
        } else {
            // Zavři všechny ostatní otevřené otázky (volitelné – pokud chceš mít otevřenou max jednu)
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Otevři kliknutou otázku
            faqItem.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});