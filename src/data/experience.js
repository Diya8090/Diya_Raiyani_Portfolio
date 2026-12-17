import { personal } from "./personal"

export const experience = [
  {
    id: "ta-dbms",
    type: "experience",
    title: "Teaching Assistant – Database Management Systems (DBMS)",
    organization: "Darshan University",
    period: "June 2026 – Present",
    description:
      "Supporting students in understanding Database Management Systems concepts, assisting with practical SQL exercises, and helping students strengthen their database fundamentals.",
  },
]

const { degree, university, period, details } = personal.education

export const education =
  degree || university
    ? [
        {
          id: "degree",
          type: "education",
          title: degree,
          organization: university,
          period,
          description: details,
        },
      ]
    : []
