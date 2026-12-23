// One entry per project. The home page deck and the Projects page both read this list.
export const projects = [
  {
    "slug": "arctic-shakes",
    "title": "Arctic Shakes",
    "deck": {
      "order": 0,
      "icon": "🧊",
      "tags": [
        "Web App",
        "School Project",
        "PHP / MySQL"
      ],
      "description": "A website for a milkshake business, made as a senior high school group project."
    },
    "grid": {
      "order": 0,
      "tags": [
        "PHP",
        "MySQL",
        "School Project"
      ],
      "description": "A website for a milkshake business, made as a senior high school group project.",
      "image": {
        "src": "/assets/images/arctic.webp",
        "alt": "Arctic Shakes",
        "width": 1340,
        "height": 771
      }
    }
  },
  {
    "slug": "wizards",
    "title": "Wizards",
    "deck": {
      "order": 1,
      "icon": "🧙",
      "tags": [
        "Web App",
        "School Website"
      ],
      "description": "A website for senior high school students with announcements, clubs and a gallery."
    },
    "grid": {
      "order": 1,
      "tags": [
        "School Website"
      ],
      "description": "A website for senior high school students with announcements, clubs and a gallery.",
      "image": {
        "src": "/assets/images/wiz.webp",
        "alt": "Wizards",
        "width": 1600,
        "height": 814
      }
    }
  },
  {
    "slug": "laundry-shop",
    "title": "Laundry Shop System",
    "deck": {
      "order": 2,
      "icon": "👔",
      "tags": [
        "UI/UX Design",
        "Figma",
        "Prototype"
      ],
      "description": "UI/UX design for a laundry shop: a dashboard for bookings and sales, and order tracking for customers."
    },
    "grid": {
      "order": 2,
      "tags": [
        "UI/UX",
        "Figma"
      ],
      "description": "UI/UX design for a laundry shop: a dashboard for bookings and sales, and order tracking for customers.",
      "image": {
        "src": "/assets/images/fig.webp",
        "alt": "Laundry Shop System",
        "width": 1418,
        "height": 958
      }
    }
  },
  {
    "slug": "pre-hispanic-filipinos",
    "title": "Pre-Hispanic Filipinos",
    "deck": {
      "order": 3,
      "icon": "🏛️",
      "tags": [
        "Web Design",
        "HTML/CSS",
        "Vanilla JS"
      ],
      "description": "An informational website about Pre-Hispanic Filipino history."
    },
    "grid": {
      "order": 3,
      "tags": [
        "HTML/CSS",
        "Vanilla JS"
      ],
      "description": "An informational website about Pre-Hispanic Filipino history.",
      "icon": "fas fa-landmark"
    }
  },
  {
    "slug": "student-records",
    "title": "Student Records",
    "deck": {
      "order": 4,
      "icon": "📚",
      "tags": [
        "Full-Stack",
        "Node.js",
        "MySQL"
      ],
      "description": "A student records app with add, search, filter, edit and delete."
    },
    "grid": {
      "order": 4,
      "tags": [
        "Node.js",
        "Express",
        "MySQL"
      ],
      "description": "A student records app with add, search, filter, edit and delete.",
      "icon": "fas fa-users"
    }
  },
  {
    "slug": "nihonotes",
    "title": "NihoNotes",
    "deck": {
      "order": 5,
      "icon": "🇯🇵",
      "tags": [
        "Web App",
        "Tailwind",
        "Vanilla JS"
      ],
      "description": "A Japanese study app with flashcards, quizzes and dialogues."
    },
    "grid": {
      "order": 5,
      "tags": [
        "Tailwind CSS",
        "JS"
      ],
      "description": "A Japanese study app with flashcards, quizzes and dialogues.",
      "icon": "fas fa-language"
    }
  },
  {
    "slug": "quickkita",
    "title": "QuickKita",
    "deck": {
      "order": 6,
      "icon": "✨",
      "tags": [
        "Web App",
        "React",
        "PHP",
        "MySQL"
      ],
      "description": "A local gig platform: post a job, apply, hire, confirm payment and report problems."
    },
    "grid": {
      "order": 6,
      "tags": [
        "React",
        "PHP",
        "MySQL"
      ],
      "description": "A local gig platform: post a job, apply, hire, confirm payment and report problems.",
      "icon": "fas fa-bolt"
    }
  },
  {
    "slug": "pesolink-misor",
    "title": "PESO-Link MisOr",
    "deck": {
      "order": 7,
      "icon": "📱",
      "tags": [
        "Mobile App",
        "React Native",
        "Node.js",
        "MySQL"
      ],
      "description": "Capstone employment app and admin website for PESO Misamis Oriental."
    },
    "grid": {
      "order": 7,
      "tags": [
        "React Native",
        "Node.js",
        "MySQL"
      ],
      "description": "Capstone employment app and admin website for PESO Misamis Oriental.",
      "icon": "fas fa-mobile-alt"
    }
  },
  {
    "slug": "vermel",
    "title": "Vermel",
    "deck": {
      "order": 8,
      "icon": "🚀",
      "tags": [
        "Freelance",
        "Front End"
      ],
      "description": "Contributed to the front end of a freelance project."
    },
    "grid": {
      "order": 8,
      "tags": [
        "Freelance",
        "Front End"
      ],
      "description": "Contributed to the front end of a freelance project.",
      "icon": "fas fa-code-branch"
    }
  },
  {
    "slug": "job-posting-service",
    "title": "Job Posting Service",
    "deck": {
      "order": 9,
      "icon": "💼",
      "tags": [
        "Full-Stack",
        "Laravel",
        "Expo"
      ],
      "description": "A web and mobile job application project with a shared MySQL database."
    },
    "grid": {
      "order": 9,
      "tags": [
        "Laravel",
        "Expo",
        "MySQL"
      ],
      "description": "A web and mobile job application project with a shared MySQL database.",
      "icon": "fas fa-briefcase"
    }
  }
];

export const inDeckOrder = [...projects].sort((a, b) => a.deck.order - b.deck.order);
export const inGridOrder = [...projects].sort((a, b) => a.grid.order - b.grid.order);
