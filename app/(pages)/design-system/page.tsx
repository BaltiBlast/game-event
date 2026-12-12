import { notFound } from "next/navigation";

import Badge from "@/app/components/Badge/Badge";
import Button from "@/app/components/Button/Button";
import Card from "@/app/components/Card/Card";
import Checkbox from "@/app/components/Checkbox/Checkbox";
import Icon from "@/app/components/Icon/Icon";
import { iconPaths } from "@/app/components/Icon/Icon.icons";
import type { IconName } from "@/app/components/Icon/Icon.types";
import Input from "@/app/components/Input/Input";
import ProgressBar from "@/app/components/ProgressBar/ProgressBar";
import Select from "@/app/components/Select/Select";
import Textarea from "@/app/components/Textarea/Textarea";

import styles from "./page.module.css";

const colorGroups = [
  {
    label: "Marque",
    tokens: [
      "--brand-forest",
      "--brand-gold",
      "--brand-ink",
    ],
  },
  {
    label: "Surfaces et textes",
    tokens: [
      "--color-background",
      "--color-navigation",
      "--color-surface",
      "--color-surface-raised",
      "--color-text",
      "--color-text-muted",
      "--color-accent-text",
    ],
  },
  {
    label: "Actions",
    tokens: [
      "--color-primary",
      "--color-on-primary",
      "--color-primary-hover",
      "--color-primary-pressed",
      "--color-secondary",
      "--color-secondary-hover",
      "--color-on-secondary-solid",
      "--color-focus",
    ],
  },
  {
    label: "États et contours",
    tokens: [
      "--color-success",
      "--color-on-success",
      "--color-warning",
      "--color-on-warning",
      "--color-danger",
      "--color-on-danger",
      "--color-border",
      "--color-shadow",
    ],
  },
];

const typography = [
  ["Titre H1 · LargeScreen", "--type-size-h1-large", "font-pixel"],
  ["Titre H1 · SmallScreen", "--type-size-h1-small", "font-pixel"],
  ["Titre H2", "--type-size-h2", "font-pixel"],
  ["Titre H3", "--type-size-h3", "font-pixel"],
  ["Titre de carte", "--type-size-card-title", "font-pixel"],
  ["Corps · Geist", "--type-size-body", "font-sans"],
  ["Texte secondaire · Geist", "--type-size-small", "font-sans"],
  ["Code · Geist Mono", "--type-size-body", "font-mono"],
];

const spacingSteps = [1, 2, 3, 4, 6, 8, 12, 16, 24];
const iconNames = Object.keys(iconPaths) as IconName[];
const iconSizes = [16, 24, 32, 48];
const iconColors = [
  { name: "star", label: "Accent doré", className: "text-ui-accent-text" },
  { name: "plus", label: "Secondaire", className: "text-ui-secondary" },
  { name: "info-box", label: "Information", className: "text-ui-text" },
  { name: "check", label: "Succès", className: "text-ui-success" },
  { name: "warning-diamond", label: "Avertissement", className: "text-ui-warning" },
  { name: "close", label: "Erreur", className: "text-ui-danger" },
] as const;

const sectionClass = "border-(length:--border-width) border-ui-border bg-ui-surface p-4 sm:p-6";
const captionClass = "wrap-anywhere font-mono text-(length:--type-size-small) text-ui-text-muted";

export default function DesignSystemPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <main lang="fr" className="mx-auto w-full max-w-(--content-max-width) px-4 py-8 sm:px-8 sm:py-12">
      <header className="mb-8 border-b-(length:--border-width) border-ui-border pb-6">
        <h1 className="font-pixel text-(length:--type-size-h1-small) leading-(--type-leading-heading) text-ui-accent-text lg:text-(length:--type-size-h1-large)">
          Design System GameEvent
        </h1>
      </header>

      <div className="grid gap-6">
        <section aria-labelledby="button" className={sectionClass}>
          <h2 id="button" className="mb-2 font-pixel text-(length:--type-size-h2)">Button</h2>
          <p className="mb-6 text-ui-text-muted">
            Survole les boutons actifs, puis utilise Tab pour les cibler et Espace pour les presser.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="border border-ui-border bg-ui-background p-4">
              <h3 className="mb-4 font-pixel text-(length:--type-size-h3)">Primary</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button>Commencer maintenant</Button>
                <Button disabled>Indisponible</Button>
              </div>
            </div>
            <div className="border border-ui-border bg-ui-background p-4">
              <h3 className="mb-4 font-pixel text-(length:--type-size-h3)">Secondary</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="secondary">Voir les scénarios</Button>
                <Button variant="secondary" disabled>Indisponible</Button>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="card" className={sectionClass}>
          <h2 id="card" className="mb-6 font-pixel text-(length:--type-size-h2)">Card</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <h3 className="mb-2 font-pixel text-(length:--type-size-card-title)">Default</h3>
              <p className="text-ui-text-muted">Surface standard et contour vert.</p>
            </Card>
            <Card variant="raised">
              <h3 className="mb-2 font-pixel text-(length:--type-size-card-title)">Raised</h3>
              <p className="text-ui-text-muted">Surface élevée avec un relief accentué.</p>
            </Card>
            <Card variant="highlighted">
              <h3 className="mb-2 font-pixel text-(length:--type-size-card-title)">Highlighted</h3>
              <p className="mb-4 text-ui-text-muted">Surface standard et contour doré.</p>
              <div className="flex flex-wrap gap-3">
                <Button>Commencer</Button>
                <Button variant="secondary">Voir les détails</Button>
              </div>
            </Card>
          </div>
        </section>

        <section aria-labelledby="badge" className={sectionClass}>
          <h2 id="badge" className="mb-6 font-pixel text-(length:--type-size-h2)">Badge</h2>
          <div className="mb-6 flex flex-wrap items-start gap-3">
            <Badge>Brouillon</Badge>
            <Badge variant="success"><Icon name="check" size={16} /> Confirmé</Badge>
            <Badge variant="warning"><Icon name="warning-diamond" size={16} /> À vérifier</Badge>
            <Badge variant="danger">Annulé</Badge>
            <Badge variant="accent"><Icon name="star" size={16} /> En vedette</Badge>
          </div>
          <div className="grid items-start gap-4 sm:grid-cols-2">
            <div className="min-w-0">
              <h3 className="mb-3 font-pixel text-(length:--type-size-card-title)">Libellé long</h3>
              <Badge variant="warning">
                <Icon name="warning-diamond" size={16} />
                La confirmation du point de rendez-vous est encore attendue avant le départ de l’aventure.
              </Badge>
            </div>
            <Card>
              <h3 className="mb-3 font-pixel text-(length:--type-size-card-title)">Aventure en forêt</h3>
              <div className="flex flex-wrap items-start gap-2">
                <Badge variant="success">Places disponibles</Badge>
                <Badge><Icon name="users" size={16} /> En groupe</Badge>
                <Badge variant="accent">Découverte</Badge>
              </div>
            </Card>
          </div>
        </section>

        <section aria-labelledby="progressbar" className={sectionClass}>
          <h2 id="progressbar" className="mb-6 font-pixel text-(length:--type-size-h2)">ProgressBar</h2>
          <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ProgressBar label="Départ" value={0} showValue />
            <ProgressBar label="Premier quart" value={25} showValue />
            <ProgressBar label="En cours" value={65} showValue />
            <ProgressBar label="Terminé" value={100} showValue />
            <ProgressBar label="Progression décimale (37,5 sur 100)" value={37.5} showValue />
            <ProgressBar label="Objectifs atteints" value={65} variant="success" showValue />
            <ProgressBar label="Participants prêts (18 sur 25)" value={18} max={25} showValue />
            <ProgressBar label="Préparation de l’itinéraire" value={42} />
            <ProgressBar label="Progression du groupe vers le point de rendez-vous au-delà du pont de pierre" value={48} showValue />
          </div>
          <Card className="mt-6">
            <h3 className="mb-3 font-pixel text-(length:--type-size-card-title)">Aventure en forêt</h3>
            <ProgressBar label="Étapes terminées (3 sur 4)" value={3} max={4} variant="success" showValue />
          </Card>
        </section>

        <section aria-labelledby="input" className={sectionClass}>
          <h2 id="input" className="mb-6 font-pixel text-(length:--type-size-h2)">Input</h2>
          <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Input label="Champ texte vide" placeholder="Saisis un nom" />
            <Input label="Champ prérempli" defaultValue="Carnet d’aventure" />
            <Input label="Adresse e-mail" type="email" placeholder="exemple@gameevent.test" />
            <Input label="Mot de passe" type="password" autoComplete="new-password" />
            <Input label="Nom du groupe (obligatoire)" required />
            <Input label="Pseudo" description="Ce nom sera visible par les autres joueurs." />
            <Input label="Code d’invitation" defaultValue="XY" error="Saisis un code de 6 caractères." />
            <Input label="Champ désactivé" defaultValue="Saisie indisponible" disabled />
            <Input label="Champ en lecture seule" defaultValue="Mode exploration" readOnly />
          </div>
        </section>

        <section aria-labelledby="textarea" className={sectionClass}>
          <h2 id="textarea" className="mb-6 font-pixel text-(length:--type-size-h2)">Textarea</h2>
          <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Textarea label="Champ vide" placeholder="Saisis ton récit" />
            <Textarea label="Champ prérempli" defaultValue={"La guilde se rassemble.\nLe départ est prévu à l’aube."} />
            <Textarea label="Récit (obligatoire)" required />
            <Textarea label="Notes de voyage" description="Utilise une ligne par étape." />
            <Textarea label="Message d’invitation" defaultValue="Bienvenue !" error="Précise le lieu du rendez-vous." />
            <Textarea label="Champ désactivé" defaultValue="Saisie indisponible" disabled />
            <Textarea label="Champ en lecture seule" defaultValue={"Itinéraire publié.\nÉtape 1 : la forêt."} readOnly />
          </div>
        </section>

        <section aria-labelledby="checkbox" className={sectionClass}>
          <h2 id="checkbox" className="mb-6 font-pixel text-(length:--type-size-h2)">Checkbox</h2>
          <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Checkbox label="Option non cochée" />
            <Checkbox label="Option cochée" defaultChecked />
            <Checkbox label="Confirmer ma participation (obligatoire)" required />
            <Checkbox label="Recevoir un rappel" description="Le rappel est envoyé avant le départ." />
            <Checkbox label="Confirmer le créneau" error="Confirme le créneau pour continuer." />
            <Checkbox label="Option indisponible" disabled />
            <Checkbox label="Option active et verrouillée" defaultChecked disabled />
            <Checkbox label="Je souhaite recevoir les informations sur les prochaines aventures et les activités de mon groupe." />
          </div>
        </section>

        <section aria-labelledby="select" className={sectionClass}>
          <h2 id="select" className="mb-6 font-pixel text-(length:--type-size-h2)">Select</h2>
          <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Select label="Sans sélection initiale" defaultValue="">
              <option value="" disabled>Choisis un parcours</option>
              <option value="forest">Sentier de la forêt</option>
              <option value="lake">Boucle du lac</option>
            </Select>
            <Select label="Sélection initiale" defaultValue="afternoon">
              <option value="morning">Matin</option>
              <option value="afternoon">Après-midi</option>
            </Select>
            <Select label="Niveau (obligatoire)" required defaultValue="">
              <option value="" disabled>Choisis un niveau</option>
              <option value="discovery">Découverte</option>
              <option value="challenge">Défi</option>
            </Select>
            <Select label="Langue" description="Cette langue sera utilisée pour les consignes.">
              <option value="fr">Français</option>
              <option value="en">Anglais</option>
            </Select>
            <Select label="Point de départ" error="Choisis un point de départ." defaultValue="">
              <option value="" disabled>Choisis un lieu</option>
              <option value="village">Place du village</option>
              <option value="bridge">Pont de pierre</option>
            </Select>
            <Select label="Champ désactivé" disabled>
              <option value="locked">Itinéraire verrouillé</option>
            </Select>
            <Select label="Destinations regroupées">
              <optgroup label="En forêt">
                <option value="clearing">Clairière</option>
                <option value="trail">Sentier</option>
              </optgroup>
              <optgroup label="Au village">
                <option value="square">Place centrale</option>
                <option value="market">Marché</option>
              </optgroup>
            </Select>
            <Select label="Créneaux disponibles">
              <option value="10">10 h</option>
              <option value="14" disabled>14 h (complet)</option>
              <option value="16">16 h</option>
            </Select>
          </div>
        </section>

        <section aria-labelledby="icon" className={sectionClass}>
          <h2 id="icon" className="mb-6 font-pixel text-(length:--type-size-h2)">Icon</h2>
          <ul className="mb-6 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {iconNames.map((name) => (
              <li key={name} className="grid min-w-0 justify-items-center gap-2 border border-ui-border bg-ui-background p-2 text-center">
                <Icon name={name} />
                <code className={captionClass}>{name}</code>
              </li>
            ))}
          </ul>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="min-w-0">
              <h3 className="mb-3 font-pixel text-(length:--type-size-h3)">Tailles</h3>
              <ul className="flex flex-wrap items-end gap-4">
                {iconSizes.map((size) => (
                  <li key={size} className="grid justify-items-center gap-2 text-ui-accent-text">
                    <Icon name="star" size={size} />
                    <span className={captionClass}>{size} px</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0">
              <h3 className="mb-3 font-pixel text-(length:--type-size-h3)">Couleurs sémantiques</h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {iconColors.map(({ name, label, className }) => (
                  <li key={label} className="flex min-w-0 flex-wrap items-center gap-2">
                    <Icon name={name} className={className} />
                    <span className="wrap-anywhere text-(length:--type-size-small)">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="mb-3 mt-6 font-pixel text-(length:--type-size-h3)">Avec Button</h3>
          <div className="flex flex-wrap items-center gap-4">
            <Button><Icon name="plus" size={16} /> Ajouter</Button>
            <Button variant="secondary" aria-label="Rechercher"><Icon name="search" /></Button>
          </div>
        </section>

        <section aria-labelledby="palette" className={sectionClass}>
          <h2 id="palette" className="mb-6 font-pixel text-(length:--type-size-h2)">Palette</h2>
          <div className="grid gap-6">
            {colorGroups.map(({ label, tokens }) => (
              <div key={label}>
                <h3 className="mb-3 font-pixel text-(length:--type-size-h3)">{label}</h3>
                <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                  {tokens.map((token) => (
                    <li key={token} className="min-w-0 border border-ui-border bg-ui-background p-2">
                      <span
                        aria-hidden="true"
                        className="mb-2 block h-8 border border-ui-border"
                        style={{ backgroundColor: `var(${token})` }}
                      />
                      <code className={captionClass}>{token}</code>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="typographie" className={sectionClass}>
          <h2 id="typographie" className="mb-6 font-pixel text-(length:--type-size-h2)">Typographie</h2>
          <dl className="grid gap-4">
            {typography.map(([label, token, font]) => (
              <div key={label} className="min-w-0 border-b border-ui-border pb-3">
                <dt className={captionClass}>{label} · {token}</dt>
                <dd
                  className={`mt-1 wrap-anywhere ${font} ${font === "font-pixel" ? "leading-(--type-leading-heading)" : ""}`}
                  style={{ fontSize: `var(${token})` }}
                >
                  Prêts pour l’aventure ?
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="geometrie" className={sectionClass}>
          <h2 id="geometrie" className="mb-6 font-pixel text-(length:--type-size-h2)">
            Espacements, bordures et ombres
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 font-pixel text-(length:--type-size-h3)">Grille d’espacement</h3>
              <ul className="grid gap-2">
                {spacingSteps.map((step) => (
                  <li key={step} className="flex items-center gap-3">
                    <code className={`w-20 ${captionClass}`}>--spacing × {step}</code>
                    <span
                      aria-hidden="true"
                      className="block h-2 max-w-full bg-ui-secondary"
                      style={{ width: `calc(var(--spacing) * ${step})` }}
                    />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 font-pixel text-(length:--type-size-h3)">Contour et reliefs</h3>
              <ul className="grid gap-4">
                <li className="border-(length:--border-width) border-ui-border bg-ui-surface-raised p-3">
                  <code className={captionClass}>--border-width</code>
                </li>
                <li className={`border-(length:--border-width) border-ui-border bg-ui-surface-raised p-3 ${styles.smallShadow}`}>
                  <code className={captionClass}>--shadow-offset-sm</code>
                </li>
                <li className={`border-(length:--border-width) border-ui-border bg-ui-surface-raised p-3 ${styles.mediumShadow}`}>
                  <code className={captionClass}>--shadow-offset-md</code>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
