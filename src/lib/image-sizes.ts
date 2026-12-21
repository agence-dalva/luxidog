/**
 * Largeur à demander (en vw) pour une image affichée en object-cover.
 *
 * Quand une photo paysage remplit un cadre plus vertical qu'elle, elle est
 * recadrée sur les côtés : elle s'affiche donc plus large que le cadre.
 * Sans en tenir compte, `sizes` fait servir une image trop petite (floue).
 *
 * @param image      dimensions de la photo (import statique)
 * @param frameRatio proportions du cadre, largeur / hauteur (ex. 4/5)
 * @param frameVw    largeur du cadre en vw
 */
export function coverVw(image: { width: number; height: number }, frameRatio: number, frameVw: number) {
  return Math.ceil(frameVw * Math.max(1, image.width / image.height / frameRatio));
}
