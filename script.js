
const portfolio = {
  name: "Ananthakrishnan V B",
  role: "Software Developer in Progress",
  email: "your-email@example.com",

  about:
    "I'm Ananthakrishnan V B, a third-year B.E. Computer " +
    "Science and Engineering student at AVIT, Chennai. " +
    "I enjoy learning through practical projects and " +
    "building my software development skills.",

  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "C",
    "Git",
    "Problem Solving"
  ],

  projects: [
    {
      title: "Personal Portfolio",
      category: "Web Development",
      description:
        "My personal website to showcase my skills, " +
        "experience, projects and progress.",
      status: "In progress"
    },
    {
      title: "Student Productivity Hub",
      category: "JavaScript",
      description:
        "A planned task manager with progress tracking " +
        "and browser-based storage.",
      status: "Planned"
    }
  ]
};

// Update browser tab title
document.title = `${portfolio.name} | Portfolio`;

// Update About section
const aboutSection = document.querySelector(
  "#about > p:not(.eyebrow)"
);

if (aboutSection) {
  aboutSection.textContent = portfolio.about;
}

// Render skills
const skillsContainer = document.querySelector("#skills-list");

if (skillsContainer) {
  skillsContainer.replaceChildren();

  portfolio.skills.forEach(skillName => {
    const skill = document.createElement("span");
    skill.className = "skill";
    skill.textContent = skillName;
    skillsContainer.appendChild(skill);
  });
}

// Render projects without duplicates
const projectsSection = document.querySelector("#projects");

if (projectsSection) {
  projectsSection.querySelectorAll(".project-card").forEach(card => {
    card.remove();
  });

  portfolio.projects.forEach(project => {
    const card = document.createElement("article");
    card.className = "project-card";

    const category = document.createElement("p");
    category.className = "eyebrow";
    category.textContent = project.category;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = project.status;

    card.append(category, title, description, status);
    projectsSection.appendChild(card);
  });
}

// Connect the email button
const contactButton = document.querySelector("#contact .button");

if (contactButton) {
  contactButton.href = `mailto:${portfolio.email}`;
}

console.log("Portfolio loaded successfully!");
