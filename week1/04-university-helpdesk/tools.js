// Assignment 04 - lookup function + custom tool
import { tool } from "langchain";
import * as z from "zod";
import { logTool } from "../common/llm.js";

// Fictional starter data from the assignment
export const universityInformation = [
  { topic: "attendance", information: "Students must maintain a minimum attendance of 75%." },
  { topic: "examination", information: "End-term examinations begin on December 15." },
  { topic: "fees", information: "The semester fee payment deadline is December 5." },
  { topic: "library", information: "The library is open from 8 AM to 10 PM." },
  { topic: "assignments", information: "Late submissions carry a penalty of 10% per day." },
  { topic: "scholarship", information: "Students with a CGPA above 9 are eligible to apply for a merit scholarship." },
];

export const AVAILABLE_TOPICS = universityInformation.map((item) => item.topic);

// Normal JavaScript lookup: trims, lowercases, and allows "exams" -> "examination" etc.
export function getUniversityInformation(topic) {
  const clean = String(topic).trim().toLowerCase();
  if (clean.length < 3) {
    return { found: false, topic: clean, message: "Topic is too short.", availableTopics: AVAILABLE_TOPICS };
  }
  const match = universityInformation.find(
    (item) => item.topic === clean || item.topic.startsWith(clean) || clean.startsWith(item.topic.slice(0, 4))
  );
  if (!match) {
    return { found: false, topic: clean, message: "No information found for this topic.", availableTopics: AVAILABLE_TOPICS };
  }
  return { found: true, topic: match.topic, information: match.information };
}

// Wrapped as a LangChain tool with a Zod schema
export const universityTool = tool(
  async ({ topic }) => {
    logTool("get_university_information", { topic });
    const result = getUniversityInformation(topic);
    console.log("[tool] result:", JSON.stringify(result));
    return JSON.stringify(result);
  },
  {
    name: "get_university_information",
    description:
      "Looks up official university policy for ONE topic. Call it once per topic. " +
      `Known topics: ${AVAILABLE_TOPICS.join(", ")}. Returns the policy text, or found=false if no information exists.`,
    schema: z.object({
      topic: z.string().min(1).describe(`One topic keyword, e.g. one of: ${AVAILABLE_TOPICS.join(", ")}`),
    }),
  }
);
