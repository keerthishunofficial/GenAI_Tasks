import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function researcherAgent(topic: string, duration: string) {
  const prompt = `You are a professional travel researcher.
Topic: ${topic}
Duration: ${duration}
Provide a detailed list of:
1. Top 5-7 attractions (with 2-sentence descriptions)
2. Local food specialties (at least 5 items)
3. Transport suggestions (how to get around)
Return the output in a clean, structured format with clear headers.`;

  const completion = await groq.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "llama-3.3-70b-versatile",
    temperature: 0.6,
  });

  return completion.choices[0]?.message?.content || "";
}

export async function writerAgent(research: string, style: string) {
  const prompt = `You are a world-class travel blogger.
Research Data: ${research}
Travel Style: ${style}
Task: Write a compelling, immersive travel blog post based on this research.
- Use a catchy, engaging tone.
- Include an introduction that hooks the reader.
- Use subheadings for different sections.
- Make it SEO-friendly.
- Match the ${style} vibe perfectly.`;

  const completion = await groq.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "llama-3.3-70b-versatile",
    temperature: 0.7,
  });

  return completion.choices[0]?.message?.content || "";
}

export async function editorAgent(draft: string) {
  const prompt = `You are a senior travel editor.
Draft: ${draft}
Task: 
1. Improve the headings for maximum engagement.
2. Add a "Pro-Tips" section at the end.
3. Generate a 5-item "Packing Checklist".
4. Extract the Title of the blog.

Return your response in this EXACT format for parsing:
[TITLE]
Insert Title Here
[CONTENT]
Insert Blog Content Here
[TIPS]
Insert Tips Here
[CHECKLIST]
- Item 1
- Item 2
...`;

  const completion = await groq.chat.completions.create({
    messages: [{ role: "user", content: prompt }],
    model: "llama-3.3-70b-versatile",
    temperature: 0.4,
  });

  return completion.choices[0]?.message?.content || "";
}

