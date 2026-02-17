// --- ELEMENTOS DEL HTML ---
const textDiv = document.getElementById("text");
const slide = document.getElementById("slide");
const photo = document.getElementById("photo");
const phrase = document.getElementById("phrase");
const music = document.getElementById("music");
const lyricsDiv = document.getElementById("lyrics");

// --- TEXTO INICIAL ---
function typeText(text, callback) {
  let i = 0;
  textDiv.innerHTML = "";
  const interval = setInterval(() => {
    textDiv.innerHTML += text.charAt(i);
    i++;
    if (i === text.length) {
      clearInterval(interval);
      setTimeout(callback, 1200);
    }
  }, 100);
}

function clearText(callback) {
  textDiv.innerHTML = "";
  setTimeout(callback, 800);
}

// --- SLIDES DE FOTOS ---
const slides = [
  { img: "Img-1 (1).jpeg", text: "Esto fue en agosto del 2025❤️." },
  { img: "Img-1 (2).jpeg", text: "Cuando me cantaste una canción😭​​❤️​." },
  { img: "Img-1 (3).jpeg", text: "Este fue en el 15 de Valeria​​​🙊​❤️​​​​" },
  { img: "Img-1 (4).jpeg", text: "Gracias por elegirme siempre❤️." },
  { img: "Img-1 (5).jpeg", text: "Incluso en los dias dificiles❤️." },
  { img: "Img-1 (6).jpeg", text: "Yo tambien te elijo todos los dias❤️." },
  { img: "Img-1 (11).jpeg", text: "Por muchos meses más juntitos🥺​❤️​." },
  { img: "Img-1 (13).jpeg", text: "Te amo mucho mi muffins de chocolate​❤️​​." },
];

function showSlides(index = 0) {
  if (index === 0) music.play();

  if (index >= slides.length) {
    startLyricsSync(); // arranca letras flotantes al final
    return;
  }

  photo.src = slides[index].img;
  phrase.innerText = slides[index].text;
  slide.classList.add("show"); // fade-in con opacity

  setTimeout(() => {
    slide.classList.remove("show"); // fade-out
    showSlides(index + 1);
  }, 2000);
}

// --- LETRAS FLOTANTES DE LA CANCIÓN ---
const lyrics = [
  { text: "Tus ojos al despertar", time: 17 },
  { text: "Podria admirarlos como si fueran estrellas", time: 22 },
  { text: "Podria caminar a tu lado y saber sin dudas que serias mio", time: 29 },
  { text: "¿Puedo tomar tu mano esta noche?", time: 34 },
  { text: "Se que eres todo lo que quiero en esta vida", time: 39 },
  { text: "Imaginaré que nos enamoramos", time: 44 },
  { text: "Y que duermo contigo bajo cielos con luz de luna", time: 49 },
  { text: "Creo que nos imaginaré juntos", time: 54 },
  { text: "Tú junto a las olas y los colores del océano en tu rostro", time: 59 },
  { text: "Dejaré a mi corazón andar en tu aire", time: 64 },
  { text: "Así que déjame volar contigo", time: 69 },
  { text: "¿Estarías para siempre conmigo?", time: 74 },
  { text: "Sigue escuchando...", time: 79 },
  { text: "Mi amor siempre será tuyo", time: 105 },
  { text: "Lo protejeré, así que no te preocupes por nada", time: 111 },
  { text: "Te diré más veces que te amo", time: 116 },
  { text: "Será tuyo para siempre, así que promete que no lo dejarás ir", time: 121 },
  { text: "Confiaré en que el universo siempre me llevará hacia ti", time: 126 },
  { text: "Imaginaré que nos enamoramos", time: 132 },
  { text: "Y que duermo contigo bajo cielos con luz de luna", time: 137 },
  { text: "Creo que nos imaginaré juntos", time: 142 },
  { text: "Tú junto a las olas y los colores del océano en tu rostro", time: 147 },
  { text: "Dejaré a mi corazón andar en tu aire", time: 152 },
  { text: "Así que déjame volar contigo", time: 157 },
  { text: "¿Estarías para siempre conmigo?", time: 162 },
];

function startLyricsSync() {
  lyricsDiv.classList.remove("hidden");

  lyrics.forEach(line => {
    const interval = setInterval(() => {
      if (music.currentTime >= line.time) {

        // Fade-out de la línea anterior
        lyricsDiv.style.opacity = 0;

        // Mostrar la nueva línea después del fade-out
        setTimeout(() => {
          lyricsDiv.innerText = line.text;
          lyricsDiv.style.opacity = 1;

          // Desaparecer después de 4 segundos
          setTimeout(() => {
            lyricsDiv.style.opacity = 0;
          }, 4000); // tiempo que querés que dure la frase
          
        }, 500); // tiempo del fade-out

        clearInterval(interval); // se ejecuta solo una vez por línea
      }
    }, 100);
  });
}


// --- SECUENCIA PRINCIPAL ---
typeText("Pensá en nosotros", () => {
  clearText(() => {
    typeText("Subí el volumen", () => {
      clearText(() => {
        showSlides(); // fotos + música
      });
    });
  });
});

let alerta73 = false;
let alerta163 = false;

audio.addEventListener("timeupdate", () => {
  if (audio.currentTime >= 73 && !alerta73) {
    alert("Sigue escuchando... 🎧");
    alerta73 = true;
  }

  if (audio.currentTime >= 163 && !alerta163) {
    alert("Gracias por escuchar hasta el final, te amo mucho❤️");
    alerta163 = true;
  }
});


