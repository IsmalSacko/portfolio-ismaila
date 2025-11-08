export const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    // top-level / pages
    'about.title': 'About',
    'about.timelineTitle': 'Experience',
    // navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'nav.resume': 'Resume',
   
    // profile
    'profile.summary': "I'm a Full Stack developer specialized in Angular (Signals, SSR) and Django/DRF. I design modern, performant and maintainable web applications and care about code quality, UX and scalability.",
  'profile.name': 'Ismaila SACKO',
  'profile.title': 'Full Stack Developer — Angular / Django',
  'profile.location': 'Avenue Maurice Thorez, 69200, France',
  'profile.email': 'ismalsacko@yahoo.fr',
  'profile.phone': '+33 6 05 75 84 94',
  'profile.website': 'https://portfolio.ismael-dev.com',

    // experience role template
    'experience.roleAt': '{role} at {company}',

    // Experience highlights (generated from portfolio.json)
    'experience.0.highlight.0': 'Technical lead for the agricultural traceability project and overall software architecture (Angular + Django).',
    'experience.0.highlight.1': 'Implemented a modular Angular frontend using Signals and RxJS, with SSR for SEO and performance.',
    'experience.0.highlight.2': 'Developed secure REST APIs (Django DRF + JWT), advanced serialization, permissions and reporting.',
    'experience.0.highlight.3': 'Continuous deployment using GitHub Actions, containerization with Docker, monitoring with Uptime Kuma & Grafana.',
    'experience.0.highlight.4': 'Led a small engineering team, defined product roadmap and integrated Agile ceremonies (2-week sprints).',

    'experience.1.highlight.0': 'Refactored authentication module (JWT, refresh tokens, Angular guards).',
    'experience.1.highlight.1': 'Built dynamic Angular components (tables, reactive forms, charts).',
    'experience.1.highlight.2': 'Frontend performance optimizations using lazy loading and manual change detection.',
    'experience.1.highlight.3': 'Integrated Django REST Framework endpoints with client-side validation.',

    'experience.2.highlight.0': 'Built an acoustic visualization web interface (Angular, Chart.js, Plotly, Django REST).',
    'experience.2.highlight.1': 'Optimized PostgreSQL queries and implemented Redis caching for large datasets.',
    'experience.2.highlight.2': 'Implemented centralized authentication and role-based permissions.',
    'experience.2.highlight.3': 'Automated PDF reporting and generated interactive charts.',

  'experience.3.highlight.0': 'Designed and developed the “SOS Sécurité” mobile application for the Malian Ministry of Security (MSPC).',
  'experience.3.highlight.1': 'Provided quick access to emergency numbers and geolocated rescue services; enabled real-time alert sending.',
  'experience.3.highlight.2': 'Integrated back-end APIs and ensured secure data handling and reliability in the field.',
  'experience.3.highlight.3': 'Worked with ministry teams and delivered user training and documentation.',

    // fallback generic
    'skills.title': 'Skills',
    // skills categories
    'skills.category.frontend': 'Frontend',
    'skills.category.backend': 'Backend',
    'skills.category.devops': 'DevOps',
    'skills.category.databases_apis': 'Databases & APIs',
    'skills.category.tools_m_thodes': 'Tools & Methods',

    // skills items (generated from portfolio.json slugs)
    'skills.item.angular_signals_ssr_standalone_components': 'Angular (Signals, SSR, Standalone Components)',
    'skills.item.typescript_javascript_es2023': 'TypeScript / JavaScript (ES2023+)',
    'skills.item.html5_css3_scss': 'HTML5 / CSS3 / SCSS',
    'skills.item.rxjs_ngrx_services_interceptors': 'RxJS, NgRx, Services & Interceptors',
    'skills.item.material_tailwindcss_primeng': 'Material, TailwindCSS, PrimeNG',
    'skills.item.responsive_design_accessibilit_wcag': 'Responsive Design & Accessibility (WCAG)',

    'skills.item.django_django_rest_framework': 'Django / Django REST Framework',
    'skills.item.python_3_async_typing_scripts': 'Python 3 (Async, Typing, Scripts)',
    'skills.item.fastapi_flask': 'FastAPI & Flask',
    'skills.item.symfony_laravel_exp_rience_projet': 'Symfony / Laravel (project experience)',

    'skills.item.docker_docker_compose': 'Docker & Docker Compose',
    'skills.item.ci_cd_github_actions_gitlab_ci_jenkins': 'CI/CD (GitHub Actions, GitLab CI, Jenkins)',
    'skills.item.linux_nginx_gunicorn': 'Linux / Nginx / Gunicorn',
    'skills.item.cloud_deployment_vps_render_railway_aws_ec2': 'Cloud Deployment (VPS, Render, Railway, AWS EC2)',

    'skills.item.postgresql_schemas_indexation_orm_django': 'PostgreSQL (Schemas, Indexing, Django ORM)',
    'skills.item.mysql_sqlite': 'MySQL / SQLite',
    'skills.item.restful_api_jwt_auth_pagination_caching': 'RESTful API, JWT Auth, Pagination, Caching',
    'skills.item.graphql_apollo_ariadne': 'GraphQL (Apollo, Ariadne)',

    'skills.item.git_github_gitlab_branche_merge_pr_ci': 'Git / GitHub / GitLab (branch, merge, PR, CI)',
    'skills.item.figma_ui_mockups_design_systems': 'Figma / UI Mockups / Design Systems',
    'skills.item.agile_scrum_jira_trello': 'Agile / Scrum / Jira / Trello',
    'skills.item.vs_code_pycharm_postman_dbeaver': 'VS Code, PyCharm, Postman, DBeaver',
    // hero ctas
    'hero.seeProjects': 'See my projects',
    'hero.downloadCV': 'Download CV',
    'projects.title': 'Projects',
    'projects.searchPlaceholder': 'Search projects by name, tech, or description',
  'projects.noResults': 'No projects found',
  // common link labels coming from portfolio.json links
  'Projects': 'Projects',
  'Contact': 'Contact',
  'Website': 'Website',
  'Portfolio': 'Portfolio',
  'GitHub': 'GitHub',
  'LinkedIn': 'LinkedIn',
  'Facebook': 'Facebook',
  'Whatsapp': 'WhatsApp',
  // footer 
  'footer.copyright': '© {year} {name}. All rights reserved.',
    'contact.title': 'Contact',
    'contact.nameLabel': 'Name',
    'contact.emailLabel': 'Email',
    'contact.phoneLabel': 'Phone',
    'contact.messageLabel': 'Message',
    'contact.nameRequired': 'Name is required.',
    'contact.emailRequired': 'Email is required.',
    'contact.phoneRequired': 'Phone is required.',
    'contact.messageRequired': 'Message is required.',
    'contact.success': 'Your message has been sent successfully.',
    'contact.error': 'There was an error sending your message.',
    'contact.submit': 'Send Message',
  // project section labels
  'project.technologies': 'Used technologies',

  // demo translations
  'project.demo': 'View Demo',
  // back to projects label
  'project.backToProjects': 'Back to projects',

  // project-specific translations (by slug)
    'project.tracabilite-terres-fertiles.name': 'Traceability — Terres Fertiles',
    'project.tracabilite-terres-fertiles.description': 'End-to-end agricultural traceability application to track the lifecycle of batches from production to distribution. Frontend developed with Angular (Signals, SSR, RxJS state management) and backend with Django REST Framework using JWT authentication. Deployed on a Dockerized server with automated CI/CD pipeline. The tool now centralizes the management of hundreds of product flows and ensures regulatory compliance.',

    'project.visualisation-acoustique-lasa.name': 'Acoustic Visualization Tool — Lasa',
    'project.visualisation-acoustique-lasa.description': 'Development of a web dashboard for analyzing and visualizing acoustic measurements collected on site. The application includes real-time charts, PDF exports, and dynamic tables. Stack: Angular, Django REST Framework, Chart.js, and WebSocket for real-time updates.',

    'project.portfolio-personnel.name': 'Personal Portfolio',
    
    'project.portfolio-personnel.description': 'My personal portfolio website built with Angular and hosted on Render. It showcases my skills, projects, and professional experience. The site is optimized for performance, SEO, and accessibility.',

    'project.erp-crm-opsise.name': 'Internal ERP & CRM — GROUPE OPSISE',
    'project.erp-crm-opsise.slug': 'erp-crm-opsise',
    // resume translations
    'resume.downloadPDF': 'Download Resume (PDF)',
    'resume.viewOnline': 'View Resume Online',
    'resume.title': 'Resume',
    'resume.description': 'Download my resume in PDF format or view it online.',

    // technologies utilized corrected in translation
  'project.erp-crm-opsise.description': 'Development and maintenance of several internal applications for HR management, invoicing, and customer tracking. Using Django and Laravel to build web solutions tailored to the company\'s specific needs. Integration of third-party APIs and automation of administrative tasks via Python scripts.',

  'project.sos-securite.name': 'SOS Sécurité — Ministry of Security',
  
  'project.sos-securite.description': 'Public mobile application providing quick access to emergency numbers and geolocated rescue services, with real-time alert sending.'
  },

  fr: {
    // top-level / pages
    'about.title': 'À propos',
    'about.timelineTitle': 'Parcours professionnel',
    // navigation
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.projects': 'Projets',
    'nav.contact': 'Contact',
    'nav.resume': 'CV',
   
    // demo translations
    'project.demo': 'Voir la démo',
    // profile
    'profile.summary': "Je suis un développeur Full Stack spécialisé en Angular (Signals, SSR) et Django/DRF. Je conçois des applications web modernes, performantes et maintenables, avec un souci constant de la qualité du code, de l'expérience utilisateur et de la scalabilité.",
  'profile.name': 'Ismaila SACKO',
  'profile.title': 'Développeur Full Stack — Angular / Django',
  'profile.location': 'Avenue Maurice Thorez, 69200, France',
  'profile.email': 'ismalsacko@yahoo.fr',
  'profile.phone': '+33 6 05 75 84 94',
  'profile.website': 'https://portfolio.ismael-dev.com',

    // experience role template
    'experience.roleAt': '{role} chez {company}',

    // Experience highlights (from portfolio.json)
    'experience.0.highlight.0': 'Pilotage technique du projet de traçabilité agricole et architecture logicielle complète (Angular + Django).',
    'experience.0.highlight.1': 'Mise en œuvre d’un front Angular modulaire avec gestion d’état via Signals et RxJS, SSR pour SEO et performance.',
    'experience.0.highlight.2': 'Développement d’API REST sécurisées (Django DRF + JWT), sérialisation avancée, gestion des permissions et reporting.',
    'experience.0.highlight.3': 'Déploiement continu via GitHub Actions, conteneurisation Docker, et supervision avec Uptime Kuma & Grafana.',
    'experience.0.highlight.4': 'Encadrement technique d’une petite équipe, définition de la roadmap produit et intégration agile (sprints 2 semaines).',

    'experience.1.highlight.0': 'Refonte du module d’authentification (JWT, refresh token, guards Angular).',
    'experience.1.highlight.1': 'Développement de composants Angular dynamiques (tableaux, formulaires réactifs, charts).',
    'experience.1.highlight.2': 'Optimisation des performances frontend via lazy loading et détection des changements manuelle.',
    'experience.1.highlight.3': 'Intégration complète des endpoints Django REST Framework et validation côté client.',

    'experience.2.highlight.0': 'Création d’une interface web de visualisation acoustique (Angular, Chart.js, Plotly, Django REST).',
    'experience.2.highlight.1': 'Optimisation des requêtes PostgreSQL et mise en cache Redis pour données volumineuses.',
    'experience.2.highlight.2': 'Mise en place d’un système d’authentification centralisé et de permissions basées sur les rôles.',
    'experience.2.highlight.3': 'Automatisation du reporting PDF et génération de graphiques interactifs.',

  'experience.3.highlight.0': 'Conception et développement de l’application mobile “SOS Sécurité” pour le Ministère malien de la Sécurité (MSPC).',
  'experience.3.highlight.1': 'Accès rapide aux numéros d’urgence et aux services de secours géolocalisés; envoi d’alertes en temps réel.',
  'experience.3.highlight.2': 'Intégration d’API back-end et sécurisation des données; robustesse en conditions terrain.',
  'experience.3.highlight.3': 'Collaboration avec les équipes ministérielles et formation des utilisateurs avec documentation.',

    // fallback generic
    'skills.title': 'Compétences',
    // skills categories
    'skills.category.frontend': 'Frontend',
    'skills.category.backend': 'Backend',
    'skills.category.devops': 'DevOps',
    'skills.category.databases_apis': 'Bases de données & APIs',
    'skills.category.tools_m_thodes': 'Outils & Méthodes',

    // skills items (générés depuis portfolio.json)
    'skills.item.angular_signals_ssr_standalone_components': 'Angular (Signals, SSR, Standalone Components)',
    'skills.item.typescript_javascript_es2023': 'TypeScript / JavaScript (ES2023+)',
    'skills.item.html5_css3_scss': 'HTML5 / CSS3 / SCSS',
    'skills.item.rxjs_ngrx_services_interceptors': 'RxJS, NgRx, Services & Interceptors',
    'skills.item.material_tailwindcss_primeng': 'Material, TailwindCSS, PrimeNG',
    'skills.item.responsive_design_accessibilit_wcag': 'Responsive Design & Accessibilité (WCAG)',

    'skills.item.django_django_rest_framework': 'Django / Django REST Framework',
    'skills.item.python_3_async_typing_scripts': 'Python 3 (Async, Typing, Scripts)',
    'skills.item.fastapi_flask': 'FastAPI & Flask',
    'skills.item.symfony_laravel_exp_rience_projet': 'Symfony / Laravel (expérience projet)',

    'skills.item.docker_docker_compose': 'Docker & Docker Compose',
    'skills.item.ci_cd_github_actions_gitlab_ci_jenkins': 'CI/CD (GitHub Actions, GitLab CI, Jenkins)',
  'skills.item.linux_nginx_gunicorn': 'Linux / Nginx / Gunicorn',
  'skills.item.cloud_deployment_vps_render_railway_aws_ec2': 'Déploiement Cloud (VPS, Render, Railway, AWS EC2)',

    'skills.item.postgresql_schemas_indexation_orm_django': 'PostgreSQL (Schémas, Indexation, ORM Django)',
    'skills.item.mysql_sqlite': 'MySQL / SQLite',
    'skills.item.restful_api_jwt_auth_pagination_caching': 'RESTful API, Auth JWT, Pagination, Caching',
    'skills.item.graphql_apollo_ariadne': 'GraphQL (Apollo, Ariadne)',

    'skills.item.git_github_gitlab_branche_merge_pr_ci': 'Git / GitHub / GitLab (branche, merge, PR, CI)',
    'skills.item.figma_ui_mockups_design_systems': 'Figma / UI Mockups / Design Systems',
    'skills.item.agile_scrum_jira_trello': 'Agile / Scrum / Jira / Trello',
    'skills.item.vs_code_pycharm_postman_dbeaver': 'VS Code, PyCharm, Postman, DBeaver',
    // hero ctas
    'hero.seeProjects': 'Voir mes projets',
    'hero.downloadCV': 'Télécharger le CV',
    'projects.title': 'Projets',
    'projects.searchPlaceholder': 'Rechercher un projet par nom, techno ou description',
  'projects.noResults': 'Aucun projet trouvé',
  // libellés courants issus de portfolio.json (liens footer)
  'Projects': 'Projets',
  'Contact': 'Contact',
  'Website': 'Site web',
  'Portfolio': 'Portfolio',
  'GitHub': 'GitHub',
  'LinkedIn': 'LinkedIn',
  'Facebook': 'Facebook',
  'Whatsapp': 'WhatsApp',
  // pied de page
  'footer.copyright': '© {year} {name}. Tous droits réservés.',
    'contact.title': 'Contact',
    'contact.nameLabel': 'Nom',
    'contact.emailLabel': 'Email',
    'contact.phoneLabel': 'Téléphone',
    'contact.messageLabel': 'Message',
    'contact.nameRequired': 'Le nom est requis.',
    'contact.emailRequired': 'L\'email est requis.',
    'contact.phoneRequired': 'Le téléphone est requis.',
    'contact.messageRequired': 'Le message est requis.',
    'contact.success': 'Votre message a été envoyé avec succès.',
    'contact.error': 'Une erreur est survenue lors de l\'envoi de votre message.',
    'contact.submit': 'Envoyer le message',
    // libellés de la section projet
    'project.technologies': 'Technologies utilisées',
    // cv translations
    'resume.downloadPDF': 'Télécharger le CV (PDF)',
    'resume.viewOnline': 'Voir le CV en ligne',
    'resume.title': 'CV',
    'resume.description': 'Téléchargez mon CV au format PDF ou consultez-le en ligne.',
    'project.backToProjects': 'Retour aux projets',
    // traductions spécifiques aux projets (par slug)
    'project.tracabilite-terres-fertiles.name': 'Traçabilité — Terres Fertiles',
    'project.tracabilite-terres-fertiles.description': 'Application complète de traçabilité agricole permettant de suivre le cycle de vie des lots depuis la production jusqu’à la distribution. Développement frontend avec Angular (Signals, SSR, state management RxJS) et backend Django REST Framework avec authentification JWT. Déploiement sur serveur Dockerisé avec pipeline CI/CD automatisé. L’outil permet aujourd’hui de centraliser la gestion de centaines de flux produits et d’assurer la conformité réglementaire.',

    'project.visualisation-acoustique-lasa.name': 'Outil de Visualisation Acoustique — Lasa',
    'project.visualisation-acoustique-lasa.description': 'Développement d’un tableau de bord web pour l’analyse et la visualisation des mesures acoustiques collectées sur site. L’application intègre des graphiques temps réel, des exports PDF et des tableaux dynamiques. Stack : Angular, Django REST Framework, Chart.js et WebSocket pour la mise à jour temps réel.',

    'project.portfolio-personnel.name': 'Portfolio Personnel',
    'project.portfolio-personnel.description': 'Mon site portfolio personnel développé avec Angular et hébergé sur Render. Il présente mes compétences, projets et expériences professionnelles. Le site est optimisé pour la performance, le SEO et l’accessibilité.',

    'project.erp-crm-opsise.name': 'ERP & CRM Interne — GROUPE OPSISE',
    'project.erp-crm-opsise.description': 'Développement et maintenance de plusieurs applications internes pour la gestion des ressources humaines, la facturation et le suivi client. Utilisation de Django et Laravel pour créer des solutions web adaptées aux besoins spécifiques de l’entreprise. Intégration d’API tierces et automatisation de tâches administratives via des scripts Python.',

    'project.sos-securite.name': 'SOS Sécurité — Ministère de la Sécurité',
    'project.sos-securite.description': 'Application mobile grand public donnant accès aux numéros d’urgence et services de secours géolocalisés, avec envoi d’alertes en temps réel.'

  }
};
