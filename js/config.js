// CILËSIMET E SALLONIT: numri, orari dhe nuancat.
// Numri dhe orari janë edhe si tekst te index.html, ndryshojini në të dy vendet.
window.KRIJIMI = {
  whatsapp: "355692281321",              // pa + dhe pa hapësira
  // orari: 0 = e diel ... 6 = e shtunë. Çdo çift është [hapet, mbyllet]. 8.5 = 08:30
  hours: { 0: [], 1: [[8.5, 13], [15, 19]], 2: [[8.5, 13], [15, 19]], 3: [[8.5, 13], [15, 19]], 4: [[8.5, 13], [15, 19]], 5: [[8.5, 13], [15, 19]], 6: [[8.5, 13], [15, 19]] },
  // nuancat: colors = nga e errëta te e çelura, tint = sfondi i rezervimit
  shades: [
    { name: "Beige Blonde", img: "beige-blonde", tint: "#E3DBC8", colors: ["#4A4036", "#74664F", "#9A8A6B", "#BFB08F", "#E2D7B9"],
      sq: "Bezhë e ftohtë me fije të çelura rreth fytyrës.", en: "Cool beige with lighter strands around the face." },
    { name: "Caramel Honey", img: "caramel-honey", tint: "#EBD3A8", colors: ["#3A2A20", "#6B4B30", "#9A6F41", "#C8995C", "#E9C78B"],
      sq: "Karamel me mjaltë, i ngrohtë dhe natyral.", en: "Caramel with honey, warm and natural." },
    { name: "Vanilje në Gold", img: "vanilje-gold", tint: "#F0DDC0", colors: ["#5A463A", "#8A6B54", "#B8936F", "#DCBB92", "#F3DDB9"],
      sq: "Vanilje e butë me reflekse të arta.", en: "Soft vanilla with golden reflections." },
    { name: "Soft Cream Vanilla", img: "soft-cream", tint: "#E2D5CC", colors: ["#2C2122", "#4B3B3A", "#70594F", "#9C7F69", "#CDB08E"],
      sq: "Bazë e errët me fije kremi. Pak mirëmbajtje.", en: "Dark base with cream strands. Low upkeep." },
    { name: "Creamy Beige", img: "creamy-beige", tint: "#EEDCC8", colors: ["#51423B", "#7E6555", "#AA8B73", "#CFB094", "#EFD9BF"],
      sq: "Bezhë kremoze me kontrast të qartë.", en: "Creamy beige with clear contrast." },
    { name: "Blonde Balayage", img: "blonde-balayage", tint: "#F3E3BF", colors: ["#6A553F", "#98794F", "#C5A26C", "#E4C78F", "#F8E7BE"],
      sq: "Bjondja më e çelur nga të gjashta.", en: "The lightest blonde of the six." }
  ]
};
