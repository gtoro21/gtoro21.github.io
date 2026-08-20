// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'gtoro21', // Cuenta cuyo perfil (avatar, nombre, bio) se muestra en el lateral.
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/gtoro22/gtoro22.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/gtoro22/gitprofile, then set base to '/gitprofile/'.
   */
  base: '/gitprofile/',
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: 'Repositorios públicos (gtoro22 · gtoro21)',
      mode: 'manual', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'updated', // Sort projects by 'stars' or 'updated'
        limit: 8, // How many projects to display.
        exclude: {
          forks: true, // Forked projects will not be displayed if set to true.
          projects: [],
        },
      },
      manual: {
        // Properties for manually specifying projects
        // El modo manual consulta la API con `repo:owner/name`, por lo que
        // acepta repositorios de cualquier cuenta. Aquí conviven las dos:
        // gtoro22 (actual) y gtoro21 (primeros años como desarrollador).
        projects: [
          'gtoro22/SIAR_KUBERNETES',
          'gtoro22/pmo_api',
          'gtoro22/jenkins_example',
          'gtoro21/vibe_code',
          'gtoro21/demoHmvc',
          'gtoro21/Bnamiericas',
          'gtoro21/kube_ejemplo',
        ],
      },
    },
    external: {
      header: 'Proyectos destacados',
      // To hide the `External Projects` section, keep it empty.
      projects: [
        {
          title: 'SIAR — Sistema Integral de Administración de Riesgos',
          description:
            'Plataforma de riesgo LC/FT/FPADM para banca: cálculo de riesgo de clientes, monitoreo de transacciones inusuales, gestión de alertas y casos y reportes regulatorios. .NET 9 con Clean Architecture y CQRS + MediatR, Blazor con Fluent UI y Radzen, EF Core sobre SQL Server, Worker Services con Hangfire y Polly, auditoría automática por interceptores de EF, autenticación Identity + LDAP y despliegue en Kubernetes. Código propietario; la infraestructura del clúster es pública.',
          imageUrl: '',
          link: 'https://github.com/gtoro22/SIAR_KUBERNETES',
        },
        {
          title: 'SIAR License Server',
          description:
            'Servidor de licencias para instalaciones on-premise basado en criptografía asimétrica RSA. Python y Flask con arquitectura limpia por capas y patrón Command, con doble interfaz sobre el mismo núcleo: CLI y API REST. Empaquetado en Docker. Repositorio privado.',
          imageUrl: '',
          link: 'https://github.com/gtoro22?tab=repositories',
        },
        {
          title: 'GIA Analítica',
          description:
            'Plataforma de analítica de gestión. Backend en Laravel dockerizado con PHPUnit y build Vite/Tailwind, y frontend en Angular 17 con Angular Material, autenticación JWT e integración de reportes Power BI embebidos. Repositorio privado.',
          imageUrl: '',
          link: 'https://github.com/gtoro22?tab=repositories',
        },
        {
          title: 'Modernización plataforma CVV — mercado de valores',
          description:
            'Reemplazo de un sistema legado en PHP con base SQL Server. Incluyó el relevamiento y la documentación completa de la base heredada (esquemas, modelos entidad-relación, procedimientos, vistas, triggers y jobs SSIS), una API REST en Node.js/Express con SQL Server, JWT, bcrypt y logging con Winston, y una app móvil en Kotlin Multiplatform / Compose Multiplatform para Android e iOS con Ktor y escaneo de documentos vía ML Kit. Repositorios privados.',
          imageUrl: '',
          link: 'https://github.com/gtoro22?tab=repositories',
        },
        {
          title: 'Primeros proyectos — cuenta gtoro21',
          description:
            'Segunda cuenta de GitHub, de mis primeros años como desarrollador: pruebas técnicas y proyectos de aprendizaje. Incluye VIBES Mini-Market (monorepo TypeScript con API en Express y frontend en Next.js 14 + Bootstrap 5), una demo de arquitectura HMVC en Spring Boot 2.7 con JPA y PostgreSQL, un servicio REST en Spring Boot con JDOM y Gson, y mis primeros manifiestos de Kubernetes. Son proyectos sencillos, y esa es justamente la idea: muestran el punto de partida.',
          imageUrl: '',
          link: 'https://github.com/gtoro21?tab=repositories',
        },
        {
          title: 'Order Management — Digitel C.A.',
          description:
            'Sistema de gestión de órdenes para clientes pospago de telecomunicaciones: suspensión, reactivación, cambio de plan y modificación de servicios, con notificaciones de deuda por SMTP, alertas de consumo por SMS vía SMSC/SMPP y sincronización con CONATEL y el facturador Ericsson Billing 2020. Java 8, Spring Boot, orquestadores SOAP y Servlet, Oracle y WebLogic 12c. Proyecto corporativo.',
          imageUrl: '',
          link: 'https://github.com/gtoro22?tab=repositories',
        },
      ],
    },
  },
  seo: {
    title:
      'Gabriel Toro — Ingeniero de Sistemas | Full Stack .NET · Java · Python',
    description:
      'Ingeniero de Sistemas con más de 7 años construyendo software de misión crítica para banca, mercado de valores y telecomunicaciones. Clean Architecture, CQRS, DDD, microservicios, Kubernetes y CI/CD.',
    imageURL: '',
  },
  social: {
    linkedin: '', // TODO: colocar el slug de tu perfil, ej. 'gabriel-toro-goncalves'
    x: '',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '',
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '',
    discord: '',
    telegram: '',
    website: '',
    phone: '', // se deja vacío a propósito: el sitio es público
    email: 'gabrielanibaltoro@gmail.com',
  },
  resume: {
    // Coloca el PDF en public/ y se sirve desde la base configurada arriba.
    // Empty fileUrl will hide the `Download Resume` button.
    fileUrl: '/gitprofile/CV_Gabriel_Toro_WEB.pdf',
  },
  skills: [
    'C#',
    '.NET 9',
    'ASP.NET Core',
    'Blazor',
    'Java',
    'Spring Boot',
    'Python',
    'Flask',
    'PHP',
    'Laravel',
    'JavaScript',
    'TypeScript',
    'Node.js',
    'Express.js',
    'Nest.js',
    'Angular',
    'React',
    'Next.js',
    'Vue.js',
    'Kotlin Multiplatform',
    'SQL Server',
    'Oracle',
    'PostgreSQL',
    'MySQL',
    'Entity Framework Core',
    'Hibernate / JPA',
    'PL/SQL',
    'Clean Architecture',
    'CQRS',
    'DDD',
    'Microservicios',
    'Apache Kafka',
    'Docker',
    'Kubernetes',
    'Jenkins',
    'Azure DevOps',
    'Git',
    'Shell Script',
    'xUnit',
    'Tailwind',
  ],
  experiences: [
    {
      company: 'Amagi',
      position:
        'Desarrollador / Referente técnico — .NET 9, Clean Architecture, CQRS, Blazor, SQL Server, Kubernetes',
      from: 'Febrero 2025',
      to: 'Presente',
      companyLink: '',
    },
    {
      company: 'Novus',
      position:
        'Desarrollador — Express.js, NestJS, Apache Kafka, PostgreSQL, Vue.js + Quasar',
      from: 'Noviembre 2024',
      to: 'Febrero 2025',
      companyLink: '',
    },
    {
      company: 'Tranred',
      position:
        'Desarrollador Full Stack — Java, Spring, React, Next.js, NestJS, SQL Server',
      from: 'Febrero 2024',
      to: 'Noviembre 2024',
      companyLink: '',
    },
    {
      company: 'CITY',
      position:
        'Desarrollador Full Stack / Arquitecto de módulo — Java 17, Spring Boot, PostgreSQL, Azure',
      from: 'Noviembre 2023',
      to: 'Abril 2024',
      companyLink: '',
    },
    {
      company: 'NDC Solutions',
      position:
        'Ingeniero de Desarrollo — Java 8/11, Spring Boot, Oracle 11g/19c, PL/SQL, Angular',
      from: '2023',
      to: '2024',
      companyLink: '',
    },
    {
      // TODO: confirmar fechas reales; el CV original no las especificaba.
      company: 'Epidata',
      position:
        'Desarrollador Java Senior — Spring Boot, ActiveMQ, MySQL, orquestación de eventos',
      from: '2023',
      to: '2023',
      companyLink: '',
    },
    {
      company: 'ITBC de Venezuela C.A.',
      position:
        'Consultor Desarrollador Backend — Java, Spring Boot, SOAP, Oracle, WebLogic, Laravel',
      from: '2020',
      to: '2023',
      companyLink: '',
    },
    {
      company: 'Movilnet',
      position:
        'Especialista en Sistemas Operativos — Solaris, Debian, Shell Script, Oracle, PostgreSQL',
      from: '2018',
      to: '2020',
      companyLink: '',
    },
    {
      company: 'UNEXPO',
      position:
        'Preparador de Electrónica Industrial — microcontroladores, C++ y Assembler',
      from: '2017',
      to: '2018',
      companyLink: '',
    },
  ],
  certifications: [],
  educations: [
    {
      institution:
        'Universidad Nacional Experimental Politécnica "Antonio José de Sucre" (UNEXPO)',
      degree: 'Ingeniero en Sistemas',
      from: '2012',
      to: '2019',
    },
    {
      institution: 'U.E.P. Instituto Rondalera',
      degree: 'Bachiller en Ciencias',
      from: '2008',
      to: '2011',
    },
  ],
  publications: [],
  // Display articles from your medium or dev account. (Optional)
  blog: {
    source: 'dev', // medium | dev
    username: '', // to hide blog section, keep it empty
    limit: 2, // How many articles to display. Max is 10.
  },
  googleAnalytics: {
    id: '', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'dim',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: false,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: true,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'caramellatte',
      'abyss',
      'silk',
      'procyon',
    ],
  },

  // Optional Footer. Supports plain text or HTML.
  footer: `Gabriel Aníbal Toro Goncalves · Ingeniero de Sistemas · Caracas, Venezuela — hecho con <a 
      class="text-primary" href="https://github.com/arifszn/gitprofile"
      target="_blank"
      rel="noreferrer"
    >GitProfile</a>`,

  enablePWA: true,
};

export default CONFIG;
