'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Dictionary } from '@/content';
import { href, type Locale } from '@/lib/i18n';
import { photos } from '@/lib/photos';
import { site } from '@/lib/site';
import { ArrowRight, Pause, Play } from './Icons';
import { VideoCta } from './VideoCta';
import styles from './HeroImmersif.module.css';

/**
 * Héros immersif de l'accueil, d'après `docs/maquette-home/`.
 *
 * **Le point délicat : les points lumineux doivent rester sur les camions.**
 * Leurs coordonnées sont en pourcentage de la photo d'origine. Un
 * `object-fit: cover` sur une image plein cadre les décalerait dès que le
 * rapport de la fenêtre s'écarte de celui de la photo. Chaque scène est donc
 * un plan centré dont la taille est calculée pour couvrir le cadre sans
 * déformation :
 *
 *     width: max(100cqw, calc(100cqh * ratio)); aspect-ratio: ratio;
 *
 * Les unités `cqw`/`cqh` se mesurent sur le cadre du héros, qui porte
 * `container-type: size`. L'image remplit ce plan, les points s'y positionnent
 * en pourcentage, et le zoom lent s'applique au plan entier — points compris.
 *
 * Reste à ne jamais toucher : le rapport déclaré dans le contenu doit être
 * celui du fichier. Recadrer une photo sans mettre à jour `ratio` décale tous
 * ses points.
 */

/** Durée d'affichage d'une scène. La barre de progression suit la même. */
const DUREE = 7000;

export function HeroImmersif({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const h = dict.home.hero;
  const scenes = h.slides;
  const total = scenes.length;

  const [actif, setActif] = useState(0);
  const [point, setPoint] = useState(0);
  const [arrete, setArrete] = useState(false);
  const [videoOuverte, setVideoOuverte] = useState(false);
  const [reduit, setReduit] = useState(false);
  /** Incrémenté à chaque changement : relance l'animation de la barre. */
  const cycle = useRef(0);

  const fige = arrete || videoOuverte;

  useEffect(() => {
    setReduit(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const aller = useCallback(
    (i: number) => {
      cycle.current += 1;
      setActif(((i % total) + total) % total);
      setPoint(0);
    },
    [total],
  );

  useEffect(() => {
    if (fige || reduit || total < 2) return;
    const minuteur = window.setTimeout(() => aller(actif + 1), DUREE);
    return () => window.clearTimeout(minuteur);
  }, [actif, fige, reduit, total, aller]);

  const scene = scenes[actif];
  const suivante = scenes[(actif + 1) % total];
  const pointActif = scene.points[point] ?? scene.points[0];

  return (
    <section className={styles.cadre} aria-label={h.region}>
      <div className={styles.scene}>
        {/* ---- Les trois plans photographiques ---- */}
        {scenes.map((s, i) => {
          const on = i === actif;
          const photo = photos[s.photo as keyof typeof photos] ?? photos.camion;
          return (
            <div
              key={s.onglet}
              className={styles.plan}
              data-actif={on || undefined}
              style={{
                width: `max(100cqw, calc(100cqh * ${s.ratio}))`,
                aspectRatio: String(s.ratio),
              }}
            >
              <div className={styles.zoom} data-anime={on && !reduit && !fige ? '' : undefined}>
                <Image
                  src={photo.src}
                  alt={s.alt}
                  fill
                  sizes="100vw"
                  priority={i === 0}
                  placeholder="blur"
                  blurDataURL={photo.vignette}
                  className={styles.image}
                />
                {s.points.map((p, j) => (
                  <button
                    key={p.cle}
                    type="button"
                    className={styles.point}
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                    aria-label={p.titre}
                    aria-pressed={on && j === point}
                    tabIndex={on ? undefined : -1}
                    onClick={() => setPoint(j)}
                  >
                    <span className={styles.onde} aria-hidden="true" />
                    <span
                      className={styles.pastille}
                      data-vif={on && j === point ? '' : undefined}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </div>
          );
        })}

        <span className={styles.voileLateral} aria-hidden="true" />
        <span className={styles.voileBas} aria-hidden="true" />

        {/* ---- Carte du point lumineux ---- */}
        <aside className={`${styles.verre} ${styles.cartePoint}`} aria-live="polite">
          <div className={styles.cartePointTete}>
            <span>{pointActif.cle}</span>
            <span>
              {point + 1} / {scene.points.length}
            </span>
          </div>
          <p className={styles.cartePointTitre} key={`${actif}-${point}`}>
            {pointActif.titre}
          </p>
          <p className={styles.cartePointTexte}>{pointActif.texte}</p>
          <p className={styles.cartePointIndice}>{h.indicePoints}</p>
        </aside>

        {/* ---- Titre ---- */}
        <div className={styles.contenu}>
          <p className={`${styles.verre} ${styles.badge}`}>
            <span className={styles.badgePoint} aria-hidden="true" />
            {h.badge}
          </p>

          <div className={styles.titres}>
            {scenes.map((s, i) => {
              const on = i === actif;
              const Titre = on ? 'h1' : 'p';
              return (
                <div
                  key={s.onglet}
                  className={styles.titreBloc}
                  data-actif={on || undefined}
                  aria-hidden={on ? undefined : true}
                >
                  <Titre className={styles.titre} key={`${i}-${actif}`}>
                    {s.titreA}
                    <br />
                    <span className={styles.titreAccent}>{s.titreB}</span>
                  </Titre>
                  <p className={styles.chapo}>{s.lead}</p>
                </div>
              );
            })}
          </div>

          <div className={styles.actions}>
            <Link href={href(locale, 'societe')} className={styles.boutonClair}>
              {h.ctaPrimary}
              <span className={styles.rond} aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </Link>
            <VideoCta
              url={site.video}
              label={h.ctaVideo}
              titre={h.videoTitre}
              fermer={h.videoFermer}
              attente={h.videoAttente}
              className={`${styles.verre} ${styles.boutonVerre}`}
              onEtat={setVideoOuverte}
            />
          </div>
        </div>

        {/* ---- Carte « suivant » ---- */}
        <button
          type="button"
          className={`${styles.verre} ${styles.souleve} ${styles.carteSuivante}`}
          onClick={() => aller(actif + 1)}
        >
          <Image
            src={(photos[suivante.photo as keyof typeof photos] ?? photos.camion).src}
            alt=""
            aria-hidden="true"
            width={104}
            height={84}
            className={styles.vignetteSuivante}
          />
          <span className={styles.carteSuivanteTexte}>
            <span className={styles.chiffre}>{scene.chiffre.n}</span>
            <span className={styles.chiffreLibelle}>{scene.chiffre.l}</span>
            <span className={styles.chiffreSuivant}>
              {h.suivant} : {suivante.onglet} →
            </span>
          </span>
        </button>

        {/* ---- Onglets, progression, commandes ---- */}
        <div className={styles.pied}>
          <div className={styles.onglets}>
            {scenes.map((s, i) => (
              <button
                key={s.onglet}
                type="button"
                className={styles.onglet}
                data-actif={i === actif || undefined}
                aria-current={i === actif ? 'true' : undefined}
                onClick={() => aller(i)}
              >
                <span className={styles.ongletNom}>
                  {String(i + 1).padStart(2, '0')} {s.onglet}
                </span>
                <span className={styles.rail}>
                  {i === actif && (
                    <span
                      key={cycle.current}
                      className={styles.jauge}
                      data-fige={fige || reduit ? '' : undefined}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`${styles.verre} ${styles.bascule}`}
            aria-label={arrete ? h.reprendre : h.pause}
            aria-pressed={arrete}
            onClick={() => setArrete((v) => !v)}
          >
            {arrete ? <Play size={14} /> : <Pause size={14} />}
          </button>

          <p className={styles.indice}>
            {h.indiceDefilement}
            <span className={styles.souris} aria-hidden="true">
              <span className={styles.molette} />
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
