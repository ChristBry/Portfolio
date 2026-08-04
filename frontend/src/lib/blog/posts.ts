export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "code"; code: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  cover: string;
  content: ContentBlock[];
};

export const posts: BlogPost[] = [
  {
    slug: "comprendre-event-loop-javascript",
    title: "Comprendre l'Event Loop en JavaScript",
    excerpt:
      "Pourquoi JavaScript est mono-thread mais jamais bloqué : call stack, microtasks et macrotasks expliqués simplement.",
    category: "JavaScript",
    date: "15 mai 2026",
    readTime: "6 min",
    cover:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        type: "p",
        text: "JavaScript s'exécute sur un seul thread : à un instant donné, une seule instruction tourne. Pourtant, une application web peut gérer des dizaines de requêtes réseau, timers et interactions utilisateur sans jamais geler l'interface. Ce tour de passe-passe, c'est l'Event Loop.",
      },
      {
        type: "h2",
        text: "Le call stack, la pile d'exécution",
      },
      {
        type: "p",
        text: "Chaque fonction appelée est empilée sur le call stack, et dépilée quand elle retourne. Tant que le stack n'est pas vide, le thread est occupé : c'est pour ça qu'une boucle infinie synchrone bloque tout, y compris le rendu de la page.",
      },
      {
        type: "h2",
        text: "Les Web APIs et la file de tâches",
      },
      {
        type: "p",
        text: "Quand on appelle setTimeout, fetch ou qu'on écoute un événement DOM, le travail n'est pas fait par le moteur JS lui-même mais délégué au navigateur (ou à Node.js). Une fois terminé, le callback correspondant est déposé dans une file d'attente plutôt qu'exécuté immédiatement.",
      },
      {
        type: "h2",
        text: "Macrotasks vs microtasks",
      },
      {
        type: "p",
        text: "Il existe en réalité deux files distinctes. Les macrotasks (setTimeout, setInterval, les événements I/O) et les microtasks (les .then() de Promise, queueMicrotask, async/await). L'Event Loop applique une règle simple : après chaque macrotask, il vide entièrement la file de microtasks avant de passer à la suivante.",
      },
      {
        type: "code",
        code: `console.log("1");

setTimeout(() => console.log("2"), 0);

Promise.resolve().then(() => console.log("3"));

console.log("4");

// Ordre affiché : 1, 4, 3, 2
// Le code synchrone passe d'abord, puis les microtasks (Promise),
// puis enfin les macrotasks (setTimeout) — même avec un délai de 0ms.`,
      },
      {
        type: "p",
        text: "Comprendre cet ordre évite des bugs classiques : un setTimeout(fn, 0) n'est jamais vraiment \"immédiat\", et une Promise résolue passera toujours avant lui. C'est cette mécanique qui rend async/await si prévisible malgré son apparence synchrone.",
      },
    ],
  },
  {
    slug: "typescript-generiques",
    title: "TypeScript : dompter les génériques pour un code plus sûr",
    excerpt:
      "Comment les génériques permettent d'écrire des fonctions et des composants réutilisables sans jamais sacrifier le typage.",
    category: "TypeScript",
    date: "2 juin 2026",
    readTime: "7 min",
    cover:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        type: "p",
        text: "Sans génériques, on a souvent le choix entre dupliquer du code pour chaque type, ou tout typer en any et perdre les vérifications du compilateur. Les génériques résolvent ce dilemme : ils décrivent une relation entre les types d'entrée et de sortie, sans figer le type exact.",
      },
      {
        type: "h2",
        text: "Le principe, en une fonction",
      },
      {
        type: "code",
        code: `function identity<T>(value: T): T {
  return value;
}

const nombre = identity(42);       // T déduit comme number
const texte = identity("bonjour"); // T déduit comme string`,
      },
      {
        type: "p",
        text: "T est un paramètre de type : TypeScript le déduit automatiquement depuis l'argument passé, et garantit que le type de retour correspond exactement au type d'entrée. Pas de any, pas de duplication.",
      },
      {
        type: "h2",
        text: "Un cas concret : une fonction fetch typée",
      },
      {
        type: "code",
        code: `async function fetchJSON<T>(url: string): Promise<T> {
  const response = await fetch(url);
  return response.json() as Promise<T>;
}

type User = { id: number; name: string };

const user = await fetchJSON<User>("/api/user/1");
// user est typé comme User : user.name est vérifié à la compilation`,
      },
      {
        type: "h2",
        text: "Contraindre un générique avec extends",
      },
      {
        type: "p",
        text: "On peut restreindre les types acceptés avec extends, pour garder de la souplesse tout en imposant une forme minimale.",
      },
      {
        type: "code",
        code: `function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}

getLength("hello");      // ok, string a .length
getLength([1, 2, 3]);    // ok, array a .length
getLength(42);            // erreur : number n'a pas .length`,
      },
      {
        type: "p",
        text: "C'est exactement ce mécanisme qui alimente les types utilitaires natifs de TypeScript comme Partial<T>, Pick<T, K> ou Record<K, V> : des génériques bien conçus, réutilisés partout dans l'écosystème.",
      },
    ],
  },
  {
    slug: "utility-types-typescript",
    title: "Les Utility Types indispensables de TypeScript",
    excerpt:
      "Partial, Pick, Omit, Record… un tour des types utilitaires natifs qui évitent de dupliquer vos interfaces.",
    category: "TypeScript",
    date: "20 juillet 2026",
    readTime: "5 min",
    cover:
      "https://images.unsplash.com/photo-1621839673705-6617adf9e890?auto=format&fit=crop&w=1200&q=80",
    content: [
      {
        type: "p",
        text: "TypeScript fournit une boîte à outils de types utilitaires, construits à partir des génériques, pour transformer un type existant plutôt que d'en réécrire un nouveau. Voici les plus utiles au quotidien.",
      },
      {
        type: "h2",
        text: "Partial<T> — tout rendre optionnel",
      },
      {
        type: "code",
        code: `interface User {
  id: number;
  name: string;
  email: string;
}

function updateUser(id: number, changes: Partial<User>) {
  // changes peut ne contenir que { name: "..." } par exemple
}`,
      },
      {
        type: "h2",
        text: "Pick<T, K> et Omit<T, K> — sélectionner ou exclure des champs",
      },
      {
        type: "code",
        code: `type UserPreview = Pick<User, "id" | "name">;
// { id: number; name: string }

type UserWithoutEmail = Omit<User, "email">;
// { id: number; name: string }`,
      },
      {
        type: "p",
        text: "Ces deux types évitent de maintenir deux interfaces qui divergent silencieusement : UserPreview reste toujours synchronisé avec User, même si on ajoute un champ plus tard.",
      },
      {
        type: "h2",
        text: "Record<K, V> — typer un dictionnaire",
      },
      {
        type: "code",
        code: `type ServiceStatus = "up" | "down" | "degraded";

const statusColor: Record<ServiceStatus, string> = {
  up: "green",
  down: "red",
  degraded: "orange",
};
// le compilateur signale immédiatement une clé manquante ou en trop`,
      },
      {
        type: "h2",
        text: "Readonly<T> — verrouiller un objet",
      },
      {
        type: "p",
        text: "Readonly<T> rend chaque propriété en lecture seule, utile pour représenter un état immuable ou une configuration qui ne doit plus changer après son initialisation.",
      },
      {
        type: "p",
        text: "Le point commun de ces types : ils dérivent toujours d'une seule source de vérité. Moins de duplication, moins de désynchronisation entre types liés, et un compilateur qui rattrape les oublis à votre place.",
      },
    ],
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}
