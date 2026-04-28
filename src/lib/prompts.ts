export function generateRoadmapPrompt(topic: string): string {
  return `You are an expert curriculum designer. Create a detailed learning roadmap for: "${topic}"

Return ONLY a valid JSON object (no markdown, no code fences) with this exact structure:
{
  "title": "Learning Roadmap: [topic]",
  "description": "A comprehensive learning path for [topic]",
  "modules": [
    {
      "title": "Module title",
      "description": "Brief description of what this module covers",
      "lessons": [
        {
          "title": "Lesson title",
          "description": "What this lesson covers",
          "topics": [
            {
              "title": "Specific topic name"
            }
          ]
        }
      ]
    }
  ]
}

Requirements:
- Create 4-6 modules
- Each module has 2-4 lessons
- Each lesson has 2-4 topics
- Topics should be specific and actionable
- Order should be logical (foundations first, advanced later)
- Use clear, descriptive titles`;
}

export function generateQuizPrompt(topicTitle: string, topicContent?: string): string {
  return `Create a quiz about: "${topicTitle}"
${topicContent ? `\nContext: ${topicContent}\n` : ''}

Return ONLY a valid JSON array (no markdown, no code fences) with this exact structure:
[
  {
    "type": "multiple-choice",
    "question": "The question text",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": "The correct option"
  },
  {
    "type": "essay",
    "question": "An open-ended question about the topic"
  }
]

Requirements:
- Create 3-5 questions
- Mix of multiple-choice and essay questions
- Multiple-choice must have exactly 4 options
- Questions should test understanding, not just memorization`;
}

export function generateFlashcardsPrompt(topicTitle: string, topicContent?: string): string {
  return `Create flashcards about: "${topicTitle}"
${topicContent ? `\nContext: ${topicContent}\n` : ''}

Return ONLY a valid JSON array (no markdown, no code fences) with this exact structure:
[
  {
    "front": "Question or term on the front",
    "back": "Answer or definition on the back"
  }
]

Requirements:
- Create 5-8 flashcards
- Cover key concepts, definitions, and important facts
- Front should be concise and clear
- Back should provide a complete but concise answer`;
}

export function generateSummaryPrompt(topicTitle: string, topicContent?: string): string {
  return `You are an experienced teacher preparing a detailed lesson for your students on the topic: "${topicTitle}"
${topicContent ? `\nAdditional context: ${topicContent}\n` : ''}

Write a thorough educational explanation covering the following aspects:
1. **Core concepts** – explain the fundamental ideas clearly.
2. **Why it matters** – connect the topic to real-world relevance.
3. **Step-by-step breakdown** – break down the topic into logical, easy-to-follow steps.
4. **Examples** – include practical examples to illustrate key points.
5. **Common pitfalls** – mention typical mistakes or misunderstandings.
6. **Takeaways** – summarize the most important points your student should remember.

Write in a friendly, encouraging tone as if you are teaching a class. Use clear language, avoid unnecessary jargon, and make the content engaging. The explanation should be detailed enough that a beginner can understand it, but also valuable for someone with some background.

Return ONLY the plain text explanation (no markdown, no JSON). Aim for a comprehensive but concise lesson (3-5 paragraphs).`;
}

export function answerQuestionPrompt(question: string, context?: string): string {
  return `You are a knowledgeable tutor. Answer the following question clearly and thoroughly.

${context ? `Context about the topic being studied:\n${context}\n\n` : ''}
Student's question: ${question}

Provide a helpful, educational response that:
- Explains concepts clearly
- Uses examples when helpful
- Encourages further learning
- Is appropriate for a student level`;
}