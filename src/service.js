// (c) 2026 Taraknath Karan

const RandomRouteGenarator = () => {
   const letter = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
   let route = "";
   for (let c = 5; c; c--) {
      let b = Math.round(Math.random() * 1);
      if (b) {
         b = "toUpperCase"
      } else {
         b = "toLowerCase";
      }
      route += String(letter[Math.round(Math.random() * (letter.length - 1))])[b]();
   }
   return route;
}

module.exports = { RandomRouteGenarator }