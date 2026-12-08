export const azmaraNecklace = {
  id: "azmara-necklace",
  name: "Azmara Necklace",
  collectionSlug: "regalia",
  crownHref: "/worlds/regalia/#azmara",
  crownName: "Azmara",
  file: "azmara-necklace.jpg",
  src: "/images/collections/regalia/azmara-necklace.jpg",
  description: "Created as a companion to Azmara, this layered necklace combines gold-toned and pastel beadwork with iridescent starfish details and a luminous spiral shell pendant.",
  alt: "Azmara Necklace with two strands of pastel and gold-toned beads, iridescent starfish and a spiral shell pendant",
};

// Primary image aliases remain available to existing homepage and crown consumers.
function necklace(crownName, collectionSlug, files, description, alts) {
  const crownSlug = crownName.toLowerCase();
  const id = `${collectionSlug === "deep-sea" && crownName === "Aurelia" ? "deep-aurelia" : crownSlug}-necklace`;
  const images = files.map((file, index) => ({ file, src: `/images/adornments/${file}`, alt: alts[index] }));
  return { id, name: `${crownName} Necklace`, crownName, crownSlug, collectionSlug,
    crownHref: `/worlds/${collectionSlug}/#${crownSlug}`, description, ...images[0], images };
}

azmaraNecklace.crownSlug = "azmara";
azmaraNecklace.images = [{ file: azmaraNecklace.file, src: azmaraNecklace.src, alt: azmaraNecklace.alt }];

export const adornments = [
  necklace("Aurelia", "deep-sea", ["deep-aurelia_necklace.jpg"],
    "Cobalt and turquoise beadwork leads to a long, ridged blue shell pendant. Iridescent leaf-shaped drops echo the darker marine forms of Aurelia.",
    ["Aurelia Necklace with blue and black beads, iridescent drops and a long blue spiral shell pendant"]),
  necklace("Eirlys", "deep-sea", ["eirlys-necklace.jpg"],
    "Layered strands of icy blue and pearlescent beads surround a pale spiral shell pendant. Small stars, shell motifs and silver-toned details give Eirlys a luminous finish.",
    ["Eirlys Necklace with layered blue and white beads, star motifs and a pale spiral shell pendant"]),
  necklace("Noctarae", "ember", ["noctarae-necklace.jpg"],
    "Crimson and rose-toned beadwork frames an ornate, dark pink pendant. Gold-toned accents and irregular hanging forms carry Noctarae's warm palette into a smaller composition.",
    ["Noctarae Necklace with red beads, pink hanging forms and an ornate rose-toned pendant"]),
  necklace("Nymara", "garden", ["nymara-necklace.jpg"],
    "Translucent green flowers punctuate a fine strand of green and pink beads. A descending cluster of pale blossoms and clear teardrops echoes Nymara's botanical forms.",
    ["Nymara Necklace with green flower motifs, pink blossoms and clear hanging teardrops"]),
  necklace("Nymera", "deep-sea", ["nymera-necklace.jpg"],
    "Blue, silver-grey and pearlescent beadwork forms a layered collar around an oval blue shell pendant. Small shell and turtle motifs add detail to Nymera's oceanic palette.",
    ["Nymera Necklace with layered blue and grey beads, marine motifs and an oval blue shell pendant"]),
  necklace("Nymira", "garden", ["nymira-necklace-1.jpg", "nymira-necklace-2.jpg"],
    "Pale green flowers and pink drops sit above scalloped strands of pastel beadwork. Iridescent shell-shaped charms bring a soft shimmer to Nymira's floral composition.",
    ["Nymira Necklace viewed from the front, with pale green flowers, pink drops and scalloped bead strands", "Side view of Nymira Necklace showing its layered floral beadwork and iridescent shell charms"]),
  necklace("Sarale", "pearl", ["sarale-necklace.jpg"],
    "Two strands of ivory, bronze and warm brown beadwork frame a pale spiral shell pendant. Elongated amber-toned drops give Sarale a gently graduated silhouette.",
    ["Sarale Necklace with ivory and bronze beadwork, amber-toned drops and a pale spiral shell pendant"]),
  necklace("Selene", "pearl", ["selene-necklace.jpg"],
    "Fine pearlescent beads sit above a second strand of pale blue and gold-toned accents. Blue crescent motifs frame Selene's large, iridescent oval shell pendant.",
    ["Selene Necklace with two pale beaded strands, blue crescent motifs and an iridescent oval shell pendant"]),
  necklace("Seraphine", "reef", ["seraphine-necklace.jpg", "seraphine-necklace-left.jpg"],
    "Pink, turquoise and lilac beads mingle with iridescent shell motifs in two layered strands. A luminous spiral pendant extends Seraphine's colourful marine language.",
    ["Seraphine Necklace viewed from the front, with pastel beads, iridescent shell motifs and a spiral pendant", "Left-side view of Seraphine Necklace showing two beaded strands and a luminous spiral pendant"]),
  necklace("Velkaria", "deep-sea", ["velkaria-necklace.jpg"],
    "Dark green and violet beadwork surrounds a sculpted, scroll-shaped pendant. Four purple teardrops and restrained gold-toned accents echo Velkaria's darker iridescence.",
    ["Velkaria Necklace with dark iridescent beads, purple teardrops and an ornate scroll-shaped pendant"]),
  necklace("Viridessa", "reef", ["viridessa-necklace.jpg"],
    "Lime and deep green beads alternate with pink accents around an ornate gold-toned pendant. Irregular pearlescent forms carry Viridessa's vivid colour into a fine, single strand.",
    ["Viridessa Necklace with green and pink beadwork and an ornate gold-toned pendant"]),
  azmaraNecklace,
];

export const companionAdornments = adornments.filter((entry) => entry.crownHref);
