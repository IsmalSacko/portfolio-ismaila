type Locale = "en" | "fr";
export type Translations = Record<Locale, Record<string, string>>;

export const TRANSLATIONS: Translations = {
  en: {
    /* navigation */
    "nav.home": "Home",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.resume": "Resume",

    /* hero */
    "hero.seeProjects": "See my projects",
    "hero.downloadCV": "Download my CV",

    /* skills */
    "skills.title": "Key Skills",

    /* skill categories */
    "skills.category.frontend": "Frontend",
    "skills.category.backend": "Backend",
    "skills.category.devops": "DevOps",
    "skills.category.autres": "Other",
    "skills.category.databases_apis": "Databases & APIs",
    "skills.category.tools_methods": "Tools & Methods",

    /* skill items (EN) */
    "skills.item.angular_signals_ssr_standalone_components":
      "Angular (Signals, SSR, Standalone Components)",
    "skills.item.typescript_javascript_es2023":
      "TypeScript / JavaScript (ES2023+)",
    "skills.item.html5_css3_scss": "HTML5 / CSS3 / SCSS",
    "skills.item.rxjs_ngrx_services_interceptors":
      "RxJS, NgRx, Services & Interceptors",
    "skills.item.material_tailwindcss_primeng": "Material, TailwindCSS, PrimeNG",
    "skills.item.responsive_design_accessibilit_wcag":
      "Responsive Design & Accessibility (WCAG)",

    "skills.item.django_django_rest_framework": "Django / Django REST Framework",
    "skills.item.python_3_async_typing_scripts": "Python 3 (Async, Typing, Scripts)",
    "skills.item.fastapi_flask": "FastAPI & Flask",
    "skills.item.symfony_laravel_exp_rience_projet":
      "Symfony / Laravel (project experience)",

    "skills.item.docker_docker_compose": "Docker & Docker Compose",
    "skills.item.ci_cd_github_actions_gitlab_ci_jenkins":
      "CI/CD (GitHub Actions, GitLab CI, Jenkins)",
    "skills.item.linux_nginx_gunicorn": "Linux / Nginx / Gunicorn",
    "skills.item.cloud_deployment_vps_render_railway_aws_ec2":
      "Cloud Deployment (VPS, Render, Railway, AWS EC2)",

    "skills.item.postgresql_schemas_indexation_orm_django":
      "PostgreSQL (Schemas, Indexing, Django ORM)",
    "skills.item.mysql_sqlite": "MySQL / SQLite",
    "skills.item.restful_api_jwt_auth_pagination_caching":
      "RESTful API, JWT Auth, Pagination, Caching",
    "skills.item.graphql_apollo_ariadne": "GraphQL (Apollo, Ariadne)",

    "skills.item.git_github_gitlab_branche_merge_pr_ci":
      "Git / GitHub / GitLab (branching, merges, PR, CI)",
    "skills.item.figma_ui_mockups_design_systems":
      "Figma / UI Mockups / Design Systems",
    "skills.item.agile_scrum_jira_trello": "Agile / Scrum / Jira / Trello",
    "skills.item.vs_code_pycharm_postman_dbeaver":
      "VS Code, PyCharm, Postman, DBeaver",

    /* projects */
    "projects.title": "My Projects",
    "projects.searchPlaceholder": "Search a project...",
    "projects.noResults": "No project matches your search.",

    /* footer */
    "footer.copyright": "© {year} {name}. All rights reserved.",

    /* about */
    "about.title": "About me",
    "about.timelineTitle": "My journey",
    "profile.summary":
      "Full-stack developer passionate about building end-to-end web applications. Expert in Angular (Signals, SSR) and backend development with Django. I deliver robust, maintainable solutions with a focus on performance and product quality.",

    /* experience helpers (EN) */
    "experience.roleAt": "{role} at {company}",
    "experience.0.highlight.0":
      "Designed and led the development of a traceability and monitoring application for agricultural supply chains.",
    "experience.0.highlight.1":
      "Frontend built with Angular (Signals, SSR); performance and accessibility optimizations.",
    "experience.0.highlight.2":
      "Backend built with Django / DRF; designed REST APIs and data models.",
    "experience.0.highlight.3":
      "Deployed using Docker and CI/CD pipelines; implemented monitoring and maintenance processes.",
    "experience.0.highlight.4":
      "Collaborated with product stakeholders and mentored junior developers.",
    "experience.1.highlight.0":
      "Implemented core frontend features and integrated third-party APIs for the traceability platform.",
    "experience.1.highlight.1":
      "Improved UI/UX and front-end performance during the contract period.",
    "experience.1.highlight.2":
      "Refactored authentication flow (JWT refresh, guards) and improved security.",
    "experience.1.highlight.3":
      "Built dynamic Angular components (reactive forms, tables, charts).",
    "experience.2.highlight.0":
      "Built internal tools for visualizing acoustic measurements and reporting dashboards.",
    "experience.2.highlight.1":
      "Integrated data pipelines and optimized database queries for near real-time displays.",
    "experience.2.highlight.2":
      "Implemented caching and optimized PostgreSQL queries for large datasets.",
    "experience.2.highlight.3":
      "Automated PDF reporting and implemented interactive chart exports.",
    "experience.3.highlight.0":
      "Delivered client-facing web applications and supported local deployments.",
    "experience.3.highlight.1":
      "Worked in cross-functional teams and applied agile methodologies.",
    "experience.3.highlight.2":
      "Built and maintained internal ERP/CRM modules and automated administrative scripts.",
    "experience.3.highlight.3":
      "Provided user training and wrote technical documentation for local teams.",

    /* contact */
    "contact.title": "Contact me",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.submit": "Send",
    "contact.nameRequired": "Name is required.",
    "contact.emailRequired": "A valid email is required.",
    "contact.messageRequired": "A message is required.",
    "contact.success": "Thanks for your message! I will reply soon.",
    "contact.error": "An error occurred. Please try again.",

    /* resume */
    "resume.title": "My Resume",
    "resume.description": "Download my resume or view it online.",
    "resume.download": "Download CV",
    "resume.viewOnline": "View online",

    /* project page */
    "project.backToProjects": "← Back to projects",
    "project.technologies": "Technologies used",
    "project.demo": "View demo",
    "project.repo": "Source code",
    "project.notFound": "Project not found."
  },

  fr: {
    /* navigation */
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.projects": "Projets",
    "nav.contact": "Contact",
    "nav.resume": "CV",

    /* hero */
    "hero.seeProjects": "Voir mes projets",
    "hero.downloadCV": "Télécharger mon CV",

    /* skills */
    "skills.title": "Compétences clés",

    /* skill categories */
    "skills.category.frontend": "Frontend",
    "skills.category.backend": "Backend",
    "skills.category.devops": "DevOps",
    "skills.category.autres": "Autres",
    "skills.category.databases_apis": "Bases de données & APIs",
    "skills.category.tools_methods": "Outils & Méthodes",

    /* skill items (FR) */
    "skills.item.angular_signals_ssr_standalone_components":
      "Angular (Signals, SSR, composants autonomes)",
    "skills.item.typescript_javascript_es2023":
      "TypeScript / JavaScript (ES2023+)",
    "skills.item.html5_css3_scss": "HTML5 / CSS3 / SCSS",
    "skills.item.rxjs_ngrx_services_interceptors":
      "RxJS, NgRx, services et intercepteurs",
    "skills.item.material_tailwindcss_primeng": "Material, TailwindCSS, PrimeNG",
    "skills.item.responsive_design_accessibilit_wcag":
      "Design responsive & accessibilité (WCAG)",

    "skills.item.django_django_rest_framework": "Django / Django REST Framework",
    "skills.item.python_3_async_typing_scripts": "Python 3 (async, typing, scripts)",
    "skills.item.fastapi_flask": "FastAPI & Flask",
    "skills.item.symfony_laravel_exp_rience_projet":
      "Symfony / Laravel (expérience projet)",

    "skills.item.docker_docker_compose": "Docker & Docker Compose",
    "skills.item.ci_cd_github_actions_gitlab_ci_jenkins":
      "CI/CD (GitHub Actions, GitLab CI, Jenkins)",
    "skills.item.linux_nginx_gunicorn": "Linux / Nginx / Gunicorn",
    "skills.item.cloud_deployment_vps_render_railway_aws_ec2":
      "Déploiement Cloud (VPS, Render, Railway, AWS EC2)",

    "skills.item.postgresql_schemas_indexation_orm_django":
      "PostgreSQL (schémas, indexation, ORM Django)",
    "skills.item.mysql_sqlite": "MySQL / SQLite",
    "skills.item.restful_api_jwt_auth_pagination_caching":
      "API RESTful, JWT, pagination, mise en cache",
    "skills.item.graphql_apollo_ariadne": "GraphQL (Apollo, Ariadne)",

    "skills.item.git_github_gitlab_branche_merge_pr_ci":
      "Git / GitHub / GitLab (branches, merges, PR, CI)",
    "skills.item.figma_ui_mockups_design_systems":
      "Figma / Maquettes UI / Design Systems",
    "skills.item.agile_scrum_jira_trello": "Agile / Scrum / Jira / Trello",
    "skills.item.vs_code_pycharm_postman_dbeaver":
      "VS Code, PyCharm, Postman, DBeaver",

    /* projects */
    "projects.title": "Mes Projets",
    "projects.searchPlaceholder": "Rechercher un projet...",
    "projects.noResults": "Aucun projet ne correspond à votre recherche.",

    /* footer */
    "footer.copyright": "© {year} {name}. Tous droits réservés.",

    /* about */
    "about.title": "À propos de moi",
    "about.timelineTitle": "Mon parcours",
    "profile.summary":
      "Développeur Full Stack passionné par la conception d’applications web modernes et performantes. Spécialisé dans Angular (Signals, SSR, RxJS) et Django / DRF ; j'apporte rigueur technique et sens produit pour livrer des solutions scalables et maintenables.",

    /* experience helpers (FR) */
    "experience.roleAt": "{role} chez {company}",
    "experience.0.highlight.0":
      "Pilotage technique du projet de traçabilité agricole et architecture logicielle complète (Angular + Django).",
    "experience.0.highlight.1":
      "Mise en œuvre d'un front Angular modulaire avec gestion d'état via Signals et RxJS, SSR pour SEO et performance.",
    "experience.0.highlight.2":
      "Développement d'API REST sécurisées (Django DRF + JWT), sérialisation avancée et gestion des permissions.",
    "experience.0.highlight.3":
      "Déploiement continu via GitHub Actions, conteneurisation Docker et supervision (Uptime Kuma, Grafana).",
    "experience.0.highlight.4":
      "Encadrement technique, définition de roadmap et intégration agile.",
    "experience.1.highlight.0":
      "Refonte du module d'authentification (JWT, refresh tokens, guards) et intégration API.",
    "experience.1.highlight.1":
      "Développement de composants Angular dynamiques et optimisation front-end.",
    "experience.1.highlight.2":
      "Refonte du flux d'authentification et renforcement de la sécurité.",
    "experience.1.highlight.3":
      "Optimisation des performances via lazy loading et bonnes pratiques Angular.",
    "experience.2.highlight.0":
      "Création d'une interface de visualisation acoustique (Angular, Chart.js, WebSocket).",
    "experience.2.highlight.1":
      "Optimisation des requêtes PostgreSQL et mise en cache (Redis) pour gros volumes de données.",
    "experience.2.highlight.2":
      "Mise en place de mises en cache et optimisation des performances des requêtes.",
    "experience.2.highlight.3":
      "Automatisation du reporting et export PDF des analyses.",
    "experience.3.highlight.0":
      "Développement et maintenance d'applications internes (ERP, CRM) et support déploiement.",
    "experience.3.highlight.1":
      "Travail en équipes pluridisciplinaires et application de méthodes agiles.",
    "experience.3.highlight.2":
      "Maintenance et développement de modules internes et automatisation de tâches administratives.",
    "experience.3.highlight.3":
      "Formation des utilisateurs et documentation technique.",

    /* contact */
    "contact.title": "Me contacter",
    "contact.name": "Nom",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.submit": "Envoyer",
    "contact.nameRequired": "Le nom est requis.",
    "contact.emailRequired": "Un email valide est requis.",
    "contact.messageRequired": "Un message est requis.",
    "contact.success": "Merci pour votre message ! Je vous répondrai bientôt.",
    "contact.error": "Une erreur est survenue. Veuillez réessayer.",

    /* resume */
    "resume.title": "Mon CV",
    "resume.description": "Téléchargez mon CV ou consultez la version en ligne.",
    "resume.download": "Télécharger le CV",
    "resume.viewOnline": "Voir en ligne",

    /* project page */
    "project.backToProjects": "← Retour aux projets",
    "project.technologies": "Technologies utilisées",
    "project.demo": "Voir la démo",
    "project.repo": "Code source",
    "project.notFound": "Projet non trouvé."
  }
};
