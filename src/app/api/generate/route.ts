import { NextResponse } from "next/server";
import { researcherAgent, writerAgent, editorAgent, imageArchitectAgent } from "@/lib/agents";

export async function POST(request: Request) {
  try {
    const { topic, duration, style, intensity } = await request.json();

    if (!topic) {
      return NextResponse.json({ error: "Destination is required" }, { status: 400 });
    }

    // Step 1: Research
    const researchData = await researcherAgent(topic, duration || "unspecified");

    // Step 2: Write
    const blogDraft = await writerAgent(researchData, `${style} (${intensity})`);

    // Step 3: Edit
    const finalContent = await editorAgent(blogDraft);

    // Improved parsing for the editor's response
    const parseSection = (content: string, tag: string) => {
      const regex = new RegExp(`\\[${tag}\\]([\\s\\S]*?)(?=\\[|$)`, "i");
      const match = content.match(regex);
      return match ? match[1].trim() : "";
    };

    const title = parseSection(finalContent, "TITLE") || `${topic} Travel Guide`;
    const content = parseSection(finalContent, "CONTENT") || finalContent;
    const tips = parseSection(finalContent, "TIPS") || "";
    const checklistRaw = parseSection(finalContent, "CHECKLIST") || "";
    
    // Convert checklist to array
    const checklist = checklistRaw.split("\n")
      .map(item => item.replace(/^- |^\d+\. /, "").trim())
      .filter(item => item.length > 0);

    return NextResponse.json({
      title,
      blog: content,
      research: researchData,
      tips,
      checklist
    });

  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate blog" }, { status: 500 });
  }
}
