/* ==========================================================================
   Portfolio Data — Eshan Gupta
   Update projects, timeline entries, and certifications here without editing
   HTML markup.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  showUpcomingProjectSlot: true,

  projects: [
    {
      id: "aws-s3-oidc-cicd",
      title: "Automated Static Website Hosting and CI/CD Pipeline",
      category: "Cloud & CI/CD",
      status: "Personal project",
      description:
        "This site runs on one integrated workflow from editing to deployment. I edit website files in the existing repository using Google Antigravity, review the diff, and approve commits and pushes through Git and GitHub. Every push to main triggers GitHub Actions, which authenticates with AWS using IAM OIDC (no permanent access keys) and deploys the updated site to the existing Amazon S3 bucket.",
      technologies: [
        "Google Antigravity",
        "Git",
        "GitHub",
        "GitHub Actions",
        "AWS IAM (OIDC)",
        "Amazon S3"
      ],
      highlights: [
        "Website files are edited in the existing repository using Google Antigravity.",
        "I review each change and approve commits and pushes through Git and GitHub.",
        "Pushes to the main branch trigger the GitHub Actions CI/CD workflow.",
        "GitHub Actions authenticates with AWS via IAM OIDC instead of permanent access keys.",
        "The updated site is deployed to the existing Amazon S3 bucket."
      ],
      flow: [
        { name: "Antigravity" },
        { name: "Review & push" },
        { name: "GitHub Actions" },
        { name: "AWS IAM (OIDC)" },
        { name: "Amazon S3" }
      ],
      repoUrl: "https://github.com/eshangupta2k8/aws-static-site",
      liveUrl: ""
    }

    /* Template for your next project:
    ,{
      id: "project-slug",
      title: "Project Title",
      category: "Linux & DevOps",
      status: "In progress",
      description: "What you built and what you learned.",
      technologies: ["Tool 1", "Tool 2"],
      highlights: ["Key technical detail."],
      flow: [],
      repoUrl: "https://github.com/eshangupta2k8/repo-name",
      liveUrl: ""
    }
    */
  ],

  journey: [
    {
      period: "Present",
      title: "B.Tech, First Year",
      organization: "JECRC Foundation",
      detail:
        "Working through CS fundamentals alongside self-study in cloud computing, Linux, DevOps, and machine learning."
    },
    {
      period: "Project",
      title: "First automated AWS deployment",
      organization: "Self-directed",
      detail:
        "Set up the S3 and GitHub Actions pipeline with keyless OIDC auth that hosts this site."
    }
  ],

  certifications: [
    /* Example:
    {
      name: "Certification Name",
      issuer: "Issuing Organization",
      date: "Month Year",
      credentialUrl: "https://..."
    }
    */
  ]
};
