import { azmaraNecklace, companionAdornments } from "./adornments.js";

export const collections = {
  "deep-sea": {
    slug: "deep-sea",
    name: "Deep Sea",
    eyebrow: "The Worlds of Ariestasia",
    description:
      "Dark forms, mineral blues and the strange beauty of things found below.",
    introduction:
      "A world drawn from the deeper ocean: shells, mineral colour, strange marine forms and darker, more mysterious compositions.",

    pieces: [
      {
        name: "Aurelia",
        images: [
          {
            file: "deep-aurelia.jpg",
            role: "hero",
            position: "center 18%",
          },
          {
            file: "deep-aurelia_right.jpg",
            role: "side",
            position: "center center",
          },
          {
            file: "deep-aurelia_necklace.jpg",
            role: "detail",
            position: "center center",
          },
          {
            file: "deep-aurelia_right_close.jpg",
            role: "detail",
            position: "center center",
          },
          {
            file: "deep-aurelia_right2.jpg",
            role: "detail",
            position: "center center",
          },
          {
            file: "deep-aurelia_right-crown.jpg",
            role: "detail",
            position: "center center",
          },
        ],
      },

      {
        name: "Nymera",
        images: [
          {
            file: "nymera.jpg",
            role: "hero",
            position: "center 20%",
            aspect: "1 / 1",
          },
          {
            file: "nymera-nocturne.jpg",
            role: "side",
            position: "center center",
          },
          {
            file: "nymera-nocturne-side.jpg",
            role: "detail",
            position: "center center",
            aspect: "4 / 3",
          },
          {
            file: "nymera-necklace.jpg",
            role: "detail",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "nymera-w-necklace.jpg",
            role: "detail",
            position: "center center",
          },
        ],
      },

      {
        name: "Eirlys",
        images: [
          {
            file: "eirlys-right.jpg",
            role: "hero",
            position: "center center",
            aspect: "4 / 3",
          },
          {
            file: "eirlys-left.jpg",
            role: "side",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "eirlys-w-necklace.jpg",
            role: "detail",
            position: "center center",
          },
          {
            file: "eirlys-necklace.jpg",
            role: "detail",
            position: "center center",
          },
        ],
      },

      {
        name: "Thalassa",
        images: [
          {
            file: "thalassa-front.jpg",
            role: "hero",
            position: "center center",
          },
          {
            file: "thalassa-w-necklace.jpg",
            role: "side",
            position: "center center",
          },
          {
            file: "thalassa-necklace.jpg",
            role: "detail",
            position: "center center",
          },
        ],
      },

      {
        name: "Velkaria",
        images: [
          {
            file: "velkaria.jpg",
            role: "hero",
            position: "center center",
            aspect: "4 / 3",
          },
          {
            file: "velkaria-left.jpg",
            role: "side",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "velkaria-right.jpg",
            role: "detail",
            position: "center center",
            aspect: "1 / 1",
            fit: "contain",
          },
          {
            file: "velkaria-necklace.jpg",
            role: "detail",
            position: "center center",
            aspect: "1 / 1",
          },
        ],
      },
    ],
  },

  pearl: {
    slug: "pearl",
    name: "Pearl",
    eyebrow: "The Worlds of Ariestasia",
    description:
      "Luminous shell, pearl and pale sculpted forms with an almost ceremonial softness.",
    introduction:
      "Pearl gathers Ariestasia's lighter works, where shell, nacre, warm metallic tones and intricate beadwork create pieces that feel luminous and ceremonial.",

    pieces: [
      {
        name: "Saralei",
        images: [
          {
            file: "saralei.jpg",
            role: "hero",
            position: "center center",
          },
          {
            file: "saralei-right.jpg",
            role: "side",
            position: "center center",
          },
          {
            file: "saralei-left.jpg",
            role: "detail",
            position: "center center",
          },
          {
            file: "saralei-w-necklace.jpg",
            role: "detail",
            position: "center center",
          },
        ],
      },

      {
        name: "Selene",
        images: [
          {
            file: "selene.jpg",
            role: "hero",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "selene-w-necklace.jpg",
            role: "detail",
            position: "center center",
          },
          {
            file: "selene-necklace.jpg",
            role: "detail",
            position: "center center",
          },
        ],
      },

      {
        name: "Sarale",
        images: [
          {
            file: "saralei-rosarium.jpg",
            role: "hero",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "sarale-right.jpg",
            role: "side",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "sarale-lefti.jpg",
            role: "detail",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "sarale-w-necklace.jpg",
            role: "detail",
            position: "center center",
          },
          {
            file: "sarale-necklace.jpg",
            role: "detail",
            position: "center center",
          },
        ],
      },
    ],
  },

  reef: {
    slug: "reef",
    name: "Reef",
    eyebrow: "The Worlds of Ariestasia",
    description:
      "Colour, movement and marine forms drawn from the shallows.",
    introduction:
      "Reef is vivid and alive: coral colour, iridescent shell, aquatic greens and the restless ornamental language of shallow water.",

    pieces: [
      {
        name: "Seraphine",
        images: [
          {
            file: "seraphine-w-necklace.jpg",
            role: "hero",
            position: "center center",
          },
          {
            file: "seraphine-left.jpg",
            role: "side",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "seraphine-necklace-left.jpg",
            role: "detail",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "seraphine-necklace.jpg",
            role: "detail",
            position: "center center",
          },
        ],
      },

      {
        name: "Aurelia",
        images: [
          {
            file: "aurelia.jpg",
            role: "hero",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "aurelia-right.jpg",
            role: "side",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "aurelia-w-necklace.jpg",
            role: "detail",
            position: "center center",
          },
        ],
      },

      {
        name: "Viridessa",
        images: [
          {
            file: "viridessa.jpg",
            role: "hero",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "viridessa-left.jpg",
            role: "side",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "viridessa-right.jpg",
            role: "detail",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "viridessa-necklace.jpg",
            role: "detail",
            position: "center center",
          },
        ],
      },
    ],
  },

  garden: {
    slug: "garden",
    name: "Garden",
    eyebrow: "The Worlds of Ariestasia",
    description:
      "Botanical forms, vivid colour and adornment in full bloom.",
    introduction:
      "Garden moves beyond the sea into flowers, leaves, vines and botanical fantasy, while retaining Ariestasia's sculptural and highly detailed approach.",

    pieces: [
      {
        name: "Nymara",
        images: [
          {
            file: "nymara.jpg",
            role: "hero",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "nymara-side.jpg",
            role: "side",
            position: "center center",
            aspect: "4 / 5",
          },
          {
            file: "nymara-w-necklace.jpg",
            role: "detail",
            position: "center center",
          },
          {
            file: "nymara-necklace.jpg",
            role: "detail",
            position: "center center",
            aspect: "1 / 1",
          },
        ],
      },

      {
        name: "Nymira",
        images: [
          {
            file: "nymira.jpg",
            role: "hero",
            position: "center center",
            aspect: "4 / 5",
          },
          {
            file: "nymira-right.jpg",
            role: "side",
            position: "center center",
            aspect: "4 / 5",
          },
          {
            file: "nymira-left.jpg",
            role: "detail",
            position: "center center",
            aspect: "4 / 5",
          },
          {
            file: "nymira-left-side.jpg",
            role: "detail",
            position: "center center",
            aspect: "4 / 5",
          },
          {
            file: "nymira-detail.jpg",
            role: "detail",
            position: "center center",
            aspect: "5 / 4",
          },
          {
            file: "nymira-necklace-1.jpg",
            role: "detail",
            position: "center center",
            aspect: "5 / 4",
          },
          {
            file: "nymira-necklace-2.jpg",
            role: "detail",
            position: "center center",
            aspect: "4 / 5",
          },
        ],
      },
    ],
  },

  ember: {
    slug: "ember",
    name: "Ember",
    eyebrow: "The Worlds of Ariestasia",
    description:
      "Heat, ritual colour and darker floral forms.",
    introduction:
      "Ember explores crimson, wine, bronze and gold: pieces with a warmer, more dramatic character inspired by flame, ceremony and richly coloured organic forms.",

    pieces: [
      {
        name: "Noctarae",
        images: [
          {
            file: "noctarae.jpg",
            role: "hero",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "noctarae-left.jpg",
            role: "side",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "noctarae-right.jpg",
            role: "detail",
            position: "center center",
            aspect: "1 / 1",
          },
          {
            file: "noctarae-necklace.jpg",
            role: "detail",
            position: "center center",
          },
        ],
      },
    ],
  },
  regalia: {
    slug: "regalia",
    name: "Regalia",
    eyebrow: "The Worlds of Ariestasia",
    description: "Regalia draws inspiration from mythical royalty and enchanted kingdoms, combining sculptural forms, antique gold and luminous, iridescent pastels.",
    pieces: [{
      slug: "azmara",
      name: "Azmara",
      description: "Azmara combines sweeping, sculptural fins and ornate spiral shell motifs with antique gold and iridescent lavender finishes. Cascading strands of pastel beads and luminous teardrops lend the crown a delicate, regal quality.",
      companion: azmaraNecklace,
      galleryLayout: "two-over-three",
      images: [
        { file: "azmara-45-right.jpg", role: "hero", alt: "Azmara crown and companion necklace, with gold and iridescent lavender fins and cascading pastel beads, viewed from the right" },
        { file: "azmara-45-left.jpg", role: "side", alt: "Azmara crown in three-quarter view from the left, showing layered sculptural fins and a spiral shell motif" },
        { file: "azmara-right.jpg", role: "detail", alt: "Right-side detail of Azmara's iridescent spiral shell and cascading bead strands with teardrops" },
        { file: "azmara-left.jpg", role: "detail", alt: "Left-side profile of Azmara with gold-edged lavender fins, a spiral shell and pastel beadwork" },
        { file: azmaraNecklace.file, role: "detail", alt: azmaraNecklace.alt },
      ],
    }, {
      slug: "zelara",
      name: "Zelara",
      description: "Zelara combines a sculptural, fan-shaped centrepiece with sweeping fins, antique gold detailing and iridescent lavender finishes. Delicate strands of pastel beadwork drape across the forehead, softening its ornate, regal silhouette.",
      galleryLayout: "one-over-two",
      images: [
        { file: "zelara-front.jpg", role: "hero", aspect: "5 / 4", fit: "contain", alt: "Zelara crown viewed from the front, with a lavender fan-shaped centrepiece, gold-edged fins and draped pastel beadwork" },
        { file: "zelara-left.jpg", role: "side", aspect: "5 / 4", fit: "contain", alt: "Left-side view of Zelara showing layered lavender fins, antique gold detailing and hanging iridescent beads" },
        { file: "zelara-right.jpg", role: "detail", aspect: "5 / 4", fit: "contain", alt: "Right-side view of Zelara with sculptural fins, a central shell motif and two draped strands of pastel beads" },
      ],
    }],
  },
};

// Resolve companions from the shared necklace records, including collection identity
// so the two Aurelia crowns cannot be confused.
for (const adornment of companionAdornments) {
  const piece = collections[adornment.collectionSlug]?.pieces.find((piece) => piece.name === adornment.crownName);
  if (!piece) throw new Error(`Missing companion crown for ${adornment.name}`);
  piece.slug ??= adornment.crownSlug;
  piece.companion = adornment;
}

export const collectionList = Object.values(collections);
