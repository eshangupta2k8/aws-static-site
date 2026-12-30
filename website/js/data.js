/* ==========================================================================
   Portfolio Content Data — Eshan Gupta
   Update projects, journey entries, and certifications here without touching
   HTML markup. Only add real work and earned credentials.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  showUpcomingProjectSlot: true,

  projects: [
    {
      id: "aws-s3-oidc-cicd",
      title: "Automated Static Website Hosting and CI/CD Pipeline",
      category: "Cloud & CI/CD",
      status: "Completed · Personal Project",
      description:
        "Built an automated deployment pipeline that deploys website updates to Amazon S3 whenever changes are pushed to GitHub. Used AWS OIDC for secure authentication without storing permanent AWS access keys.",
      technologies: [
        "Amazon S3",
        "GitHub Actions",
        "AWS IAM",
        "OIDC",
        "Git and GitHub"
      ],
      highlights: [
        "Deploys static website updates to Amazon S3 automatically on every push.",
        "Uses federated IAM role assumption via OpenID Connect (OIDC) from GitHub Actions.",
        "Avoids long-lived AWS access keys in repository secrets."
      ],
      flow: [
        { step: "01", name: "GitHub Push", detail: "Code change pushed" },
        { step: "02", name: "GitHub Actions", detail: "Workflow triggered" },
        { step: "03", name: "AWS IAM (OIDC)", detail: "Keyless role auth" },
        { step: "04", name: "Amazon S3", detail: "Static site updated" }
      ],
      repoUrl: "https://github.com/eshangupta2k8/aws-static-site",
      liveUrl: ""
    }

    /* Example template for your next project:
    ,{
      id: "project-slug",
      title: "Project Title",
      category: "Linux & DevOps",
      status: "In Progress",
      description: "Short, factual description of what you built and why.",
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
        "Developing core computer science and engineering fundamentals alongside self-directed study in cloud, Linux, DevOps, and machine learning."
    },
    {
      period: "Milestone",
      title: "First Automated Cloud Deployment",
      organization: "Independent Project",
      detail:
        "Completed an end-to-end static hosting pipeline on AWS using keyless OIDC authentication (see Featured Projects above)."
    }
  ],

  // Leave empty until certifications are completed.
  certifications: [
    /* Example template:
    {
      name: "Certification Name",
      issuer: "Issuing Organization",
      date: "Month Year",
      credentialUrl: "https://..."
    }
    */
  ]
};
