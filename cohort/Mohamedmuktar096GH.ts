interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const mohamed: CohortMember = {
  name: "Mohamed Muktar",
  location: "Garissa, Kenya",
  goals: [
    "Master TypeScript and React",
    "Build full-stack software applications",
    "Collaborate effectively using Git and GitHub"
  ],
  githubUrl: "https://github.com/Mohamedmuktar096GH"
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(mohamed));
S
