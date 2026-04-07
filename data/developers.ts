import { Developer } from "@/types/developers";
declare global {
  var globalDevelopers: Developer[] | undefined;
}

export const initialDevelopers: Developer[] = [
  {
    id: 1,
    username: "john",
    name: "John Doe",
    title: "Senior Software Engineer",
    bio: "Passionate about building scalable web applications and exploring new technologies.",
    rating: 4.5,
    isNew: false,
  },
  {
    id: 2,
    username: "jane",
    name: "Jane Smith",
    title: "Frontend Developer",
    bio: "Specializes in React and has a keen eye for design and user experience.",
    rating: 4.8,
    isNew: false,
  },
  {
    id: 3,
    username: "alice",
    name: "Alice Johnson",
    title: "Data Scientist",
    bio: "Loves working with data and building machine learning models to solve real-world problems.",
    rating: 4.7,
    isNew: true,
  },
];
export const developers = global.globalDevelopers || initialDevelopers;
if (!global.globalDevelopers) {
  global.globalDevelopers = developers;
}
