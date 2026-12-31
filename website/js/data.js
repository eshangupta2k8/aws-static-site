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
        "One integrated project covering development, version control, automated deployment, and static hosting for this portfolio. Google Antigravity assists with editing files inside the existing repository, while I review every change and approve commits and pushes. Git and GitHub manage version control, GitHub Actions runs the CI/CD deployment workflow using AWS IAM OIDC authentication (without permanent access keys), and Amazon S3 hosts the live site.",
      technologies: [
        "Google Antigravity",
        "Git",
        "GitHub",
        "GitHub Actions",
        "AWS IAM OIDC",
        "Amazon S3"
      ],
      highlights: [
        "Google Antigravity helps edit and improve the website directly inside the existing repository.",
        "I review the changes and explicitly approve commits and pushes.",
        "GitHub stores the source code and version history.",
        "GitHub Actions automatically starts the deployment workflow on pushes to the main branch.",
        "AWS IAM OIDC provides secure authentication without storing permanent AWS access keys.",
        "The updated website is deployed to the existing Amazon S3 bucket."
      ],
      roles:
        "Antigravity assists with development. Git and GitHub manage version control. GitHub Actions handles automated deployment. Amazon S3 hosts the website.",
      flow: [
        { name: "Google Antigravity" },
        { name: "Git" },
        { name: "GitHub" },
        { name: "GitHub Actions" },
        { name: "AWS IAM OIDC" },
        { name: "Amazon S3" }
      ],
      futureEnhancements: {
        title: "Amazon CloudFront (Planned)",
        items: [
          "HTTPS delivery.",
          "CDN-based content caching.",
          "Improved global content delivery.",
          "Secure access to the S3 origin."
        ],
        note:
          "Not implemented yet while my AWS account is awaiting verification. The website does not currently serve over HTTPS."
      },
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
    {
      name: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      date: "",
      credentialUrl: "assets/docs/aws-cloud-practitioner-certificate.pdf"
    }
  ]
};
