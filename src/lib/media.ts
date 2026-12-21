/* Photos du client, importées statiquement : Next génère tailles, formats modernes et flou de chargement. */
import balladeForet from "../../public/media/photos/balade-foret.jpg";
import balladeForetPaysage from "../../public/media/photos/balade-foret-paysage.jpg";
import chiensCamion from "../../public/media/photos/chiens-camion.jpg";
import drogoEauCourse from "../../public/media/photos/drogo-eau-course.jpg";
import drogoEauSaut from "../../public/media/photos/drogo-eau-saut.jpg";
import drogoForet from "../../public/media/photos/drogo-foret.jpg";
import huskyEau from "../../public/media/photos/husky-eau.jpg";
import meutePissenlits from "../../public/media/photos/meute-pissenlits.jpg";
import olivierDrogo from "../../public/media/photos/olivier-drogo.jpg";
import pensionGroupe from "../../public/media/photos/pension-groupe.jpg";
import pensionInterieur from "../../public/media/photos/pension-interieur.jpg";
import pereEtFils from "../../public/media/photos/pere-et-fils.jpg";
import raygalChiot from "../../public/media/photos/raygal-chiot.jpg";
import raygalPortrait from "../../public/media/photos/raygal-portrait.jpg";
import raygalVoiture from "../../public/media/photos/raygal-voiture.jpg";
import reeducationRencontre from "../../public/media/photos/reeducation-rencontre.jpg";
import tobyMorsure1 from "../../public/media/photos/toby-morsure-1.jpg";
import tobyMorsure2 from "../../public/media/photos/toby-morsure-2.jpg";

export const photos = {
  balladeForet,
  /** Recadrage paysage de balade-foret : pour les grands bandeaux (moins de pixels à décoder) */
  balladeForetPaysage,
  chiensCamion,
  drogoEauCourse,
  drogoEauSaut,
  drogoForet,
  huskyEau,
  meutePissenlits,
  olivierDrogo,
  pensionGroupe,
  pensionInterieur,
  pereEtFils,
  raygalChiot,
  raygalPortrait,
  raygalVoiture,
  reeducationRencontre,
  tobyMorsure1,
  tobyMorsure2,
};

export type Video = {
  src: string;
  poster: string;
  title: string;
  caption: string;
  /** Dimensions d'origine : la vidéo est affichée dans ses proportions, sans recadrage */
  width: number;
  height: number;
};

const v = (name: string) => ({
  src: `/media/videos/${name}.mp4`,
  poster: `/media/videos/${name}.avif`,
});

export const videos = {
  agilityDrogo: {
    ...v("agility-drogo"),
    title: "Drogo sur le parcours",
    caption: "Confiance, écoute et plaisir de travailler ensemble.",
    width: 1280,
    height: 720,
  },
  seanceRaygal: {
    ...v("seance-raygal"),
    title: "Séance de travail avec Raygal, 13 mois",
    caption: "Concentration et rappel, sur un terrain plein de distractions.",
    width: 720,
    height: 1280,
  },
  stageJohanna: {
    ...v("stage-johanna"),
    title: "Stage de rééducation",
    caption: "La passation : le maître reprend la main, accompagné pas à pas.",
    width: 720,
    height: 1280,
  },
  stageJohannaElsaVanessa: {
    ...v("stage-johanna-elsa-vanessa"),
    title: "Stage de rééducation en groupe",
    caption: "Mises en situation réelles, en présence d'autres chiens.",
    width: 720,
    height: 1280,
  },
  tobyTemoignage: {
    ...v("toby-temoignage"),
    title: "L'histoire de Toby",
    caption: "Du chien qui mordait à la balade sereine.",
    width: 636,
    height: 848,
  },
  tobyProgres: {
    ...v("toby-progres"),
    title: "Toby : les progrès au centre",
    caption: "Travail quotidien sur le terrain, en confiance.",
    width: 720,
    height: 1280,
  },
  tobySuite: {
    ...v("toby-suite"),
    title: "Toby, après quelques jours",
    caption: "Un chien qui retrouve des repères et du calme.",
    width: 720,
    height: 1280,
  },
} satisfies Record<string, Video>;
