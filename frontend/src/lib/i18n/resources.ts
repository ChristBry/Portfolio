export const resources = {
  fr: {
    common: {
      nav: {
        home: "Accueil",
        about: "À propos",
        projects: "Projets",
        blog: "Articles",
        contact: "Contact",
      },
      actions: {
        toggleThemeToLight: "Passer au thème clair",
        toggleThemeToDark: "Passer au thème sombre",
        switchLanguage: "Changer de langue",
        openMenu: "Ouvrir le menu",
        closeMenu: "Fermer le menu",
      },
    },
  },
  en: {
    common: {
      nav: {
        home: "Home",
        about: "About",
        projects: "Projects",
        blog: "Blog",
        contact: "Contact",
      },
      actions: {
        toggleThemeToLight: "Switch to light theme",
        toggleThemeToDark: "Switch to dark theme",
        switchLanguage: "Switch language",
        openMenu: "Open menu",
        closeMenu: "Close menu",
      },
    },
  },
} as const;

export type AppLocale = keyof typeof resources;
export const locales: AppLocale[] = ["fr", "en"];
export const defaultLocale: AppLocale = "fr";
