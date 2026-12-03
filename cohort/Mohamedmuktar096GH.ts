interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Mohamed Muktar",
  location: "Garissa, Kenya",
  goals: ["Build a real web app", "Get my first developer job"],
  githubUrl: "https://github.com/Mohamedmuktar096GH",
};

function introduce(member: CohortMember): string {
  const goalList = member.goals.join(" and ");
  return `I'm ${member.name} from ${member.location}. I want to ${goalList}.`;
}

console.log(introduce(me));
