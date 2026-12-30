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
      title: "Automated S3 deployment with GitHub Actions",
      category: "Cloud & CI/CD",
      status: "Personal project",
      description:
        "This site deploys itself. Whenever I push a change to GitHub, an Actions workflow syncs the updated files straight to Amazon S3. I configured AWS OIDC so GitHub can assume an IAM role directly instead of storing permanent access keys in the repo.",
      technologies: [
        "Amazon S3",
        "GitHub Actions",
        "AWS IAM",
        "OIDC",
        "Git"
      ],
      highlights: [
        "Changes pushed to the main branch go live on S3 automatically.",
        "Uses short-lived OIDC credentials instead of long-lived access keys."
      ],
      flow: [
        { name: "Push to GitHub" },
        { name: "GitHub Actions" },
        { name: "IAM role (OIDC)" },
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
