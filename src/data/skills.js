import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaMobileAlt,
} from "react-icons/fa";

import {
  SiCplusplus,
  SiC,
  SiPython,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { TbBrain } from "react-icons/tb";

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: FaHtml5, level: 90 },
      { name: "CSS", icon: FaCss3Alt, level: 88 },
      { name: "JavaScript", icon: FaJs, level: 82 },
      { name: "React", icon: FaReact, level: 85 },
      { name: "Responsive Design", icon: FaMobileAlt, level: 87 },
    ],
  },
  {
    title: "Programming",
    skills: [
      { name: "C", icon: SiC, level: 75 },
      { name: "C++", icon: SiCplusplus, level: 72 },
      { name: "Python", icon: SiPython, level: 68 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: FaGitAlt, level: 80 },
      { name: "GitHub", icon: FaGithub, level: 82 },
      { name: "VS Code", icon: VscVscode, level: 95 },
      { name: "Figma", icon: FaFigma, level: 65 },
      { name: "Vite", icon: SiVite, level: 85 },
    ],
  },
  {
    title: "Future Learning",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, level: 40 },
      { name: "Express", icon: SiExpress, level: 35 },
      { name: "MongoDB", icon: SiMongodb, level: 35 },
      { name: "AI", icon: TbBrain, level: 45 },
      { name: "Next.js", icon: SiNextdotjs, level: 30 },
    ],
  },
];