window.addEventListener("load", function () {
const loader = document.querySelector(".loader");
loader.className += " hidden";
});

// ===============toggle icon navbar===============
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");


menuIcon.onclick = () => {
    menuIcon.classList.toggle('close-icon');
    navbar.classList.toggle('active');
}
// ===============scroll section active link===============

let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if(top >= offset && top < offset + height){
            navLinks.forEach.apply(links => {
                links.classList.remove("active");
                document.querySelector("header nav a[href*=" + id + "]").classList.add("active");
            });
        };
    });
// ===============stick navbar===============
let header = document.querySelector("header");
header.classList.toggle("sticky", window.scrollY > 100);
// ===============remove icon toggle navbar===============
menuIcon.classList.remove("close-icon");
navbar.classList.remove("active");
};
// ===============counting===============
const counts = document.querySelectorAll(".count");
const speed = 999
counts.forEach((counter) => {
    function upData(){
        const target = Number(counter.getAttribute("data-target"))
        const count = Number(counter.innerText)
        const inc = target / speed
        if(count < target){
            counter.innerText = Math.floor(inc + count)
            setTimeout(upData, 1)
        }else{
            counter.innerText = target
        }
    }
    upData()
})
// ===============scroll reveal===============

// =========== FOR CUSTOMIZATION ===========
// THEME 
const theme = document.querySelector('#theme');
const themeModal = document.querySelector('.customize-theme');
const fontSizes = document.querySelectorAll('.choose-size span'); 
var root = document.querySelector(':root');
const colorPalette = document.querySelectorAll('.choose-color span');
const Bg1 = document.querySelector('.bg-1');
const Bg2 = document.querySelector('.bg-2');
const Bg3 = document.querySelector('.bg-3');

// THEME/DISPLAY COSTOMIZATION

// open modal
const openThemeModal = () =>{
    themeModal.style.display = 'grid';
}
// closes modal
const closeThemeModal = (e) => {
    if(e.target.classList.contains('customize-theme')){
        themeModal.style.display = 'none';

    }
}
// close modal
themeModal.addEventListener('click', closeThemeModal)
theme.addEventListener('click', openThemeModal);

// ====================== FONTS ===============
// remove active class from span or  font size selector
const removeSizeSelector = () => {
    fontSizes.forEach(size => {
        size.classList.remove('active')
    })
}
fontSizes.forEach(size => {
    size.addEventListener('click', () => {
        removeSizeSelector();
        let fontSize;
        size.classList.toggle('active');
    if(size.classList.contains('font-size-1')){
        fontSize = '10px';
        // root.style.classList.contains('----sticky-top-left', '5.4rem');
        // root.style.classList.contains('----sticky-top-right', '5.4rem');
    } else if(size.classList.contains('font-size-2')){
        fontSize = '13px';
        // root.style.classList.contains('----sticky-top-left', '5.4rem');
        // root.style.classList.contains('----sticky-top-right', '-7rem');
    } else if(size.classList.contains('font-size-3')){
        fontSize = '16px';
        // root.style.classList.contains('----sticky-top-left', '-2rem');
        // root.style.classList.contains('----sticky-top-right', '-17rem');
    } else if(size.classList.contains('font-size-4')){
        fontSize = '19px';
        // root.style.classList.contains('----sticky-top-left', '-5rem');
        // root.style.classList.contains('----sticky-top-right', '-33rem');
    } else if(size.classList.contains('font-size-5')){
        fontSize = '22px';
    }

    //  change font size of  the root html element
        document.querySelector('html').style.fontSize = fontSize;  

    })
})
// remove active class  from color
    const changeActiveColorClass = () => {
        colorPalette.forEach(colorPicher => {
            colorPicher.classList.remove('active');
        })
    }
// change primary color
colorPalette.forEach(color => {
    color.addEventListener('click', () => {
        let primaryHue;
// remove active class  from color
        changeActiveColorClass();
        if(color.classList.contains('color-1')){
            primaryHue = 252;
        }else  if(color.classList.contains('color-2')){
            primaryHue = 52;
        }else  if(color.classList.contains('color-3')){
            primaryHue = 352;
        }else  if(color.classList.contains('color-4')){
            primaryHue = 152;
        }else  if(color.classList.contains('color-5')){
            primaryHue = 202;
        }
        color.classList.add('active');
        root.style.setProperty('--primary-color-hue', primaryHue);
    })
})

// theme BACKGROUND VALUES
let lightColorLightness;
let whiteColorLightness;
let darkColorLightness;

// change background color
    const changeBG = () => {
        root.style.setProperty('--light-color-lightness', lightColorLightness);
        root.style.setProperty('--white-color-lightness', whiteColorLightness);
        root.style.setProperty('--dark-color-lightness', darkColorLightness);
    }
// END 
Bg1.addEventListener('click', () => {
    // add active class
    Bg1.classList.add('active');
    // remove active class from the others
    Bg2.classList.remove('active');
    Bg3.classList.remove('active');
    // remove customize changes  from local stoge
    window.location.reload();
})
Bg2.addEventListener('click', () => {
    darkColorLightness = '95%';
    whiteColorLightness = '20%';
    lightColorLightness = '15%';

    // add active class
    Bg2.classList.add('active');
    // remove active class from the others
    Bg1.classList.remove('active');
    Bg3.classList.remove('active');
    changeBG();
})
Bg3.addEventListener('click', () => {
    darkColorLightness = '95%';
    whiteColorLightness = '10%';
    lightColorLightness = '0%';

    // add active class
    Bg3.classList.add('active');
    // remove active class from the others
    Bg1.classList.remove('active');
    Bg2.classList.remove('active');
    changeBG();
})
// ================THIS IS THE SIDE OF SCROLLREAVELL===========
ScrollReveal({
    reset: true,
    distance: '60px',
    duration: 2500,
    delay: 400
   }); 
   ScrollReveal().reveal('.content-home-scrolll-first, .heading', {delay: 500, origin: 'left'});
   ScrollReveal().reveal('.content-home-scroll-secondary, .sociol-media', {delay: 500, origin: 'top'});
   ScrollReveal().reveal('.home-content .btn, .content-home-scrolll-third, form input', {delay: 600, origin: 'top'});
   ScrollReveal().reveal('.about-img', {delay: 600, origin: 'top'});
   ScrollReveal().reveal('.services-contaner .services-box', {delay: 500, origin: 'left'});
   ScrollReveal().reveal('.portiforio-container .protiforio-box', {delay: 500, origin: 'right'});
   ScrollReveal().reveal(' form .input-box, textarea', {delay: 500, origin: 'right'});
   ScrollReveal().reveal('.counter-wrapper', {delay: 600, origin: 'top'});
   ScrollReveal().reveal('.footer-text', {delay: 600, origin: 'right'});
   ScrollReveal().reveal('.footer-iconTop a', {delay: 600, origin: 'left'});
   