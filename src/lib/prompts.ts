export function generateRoadmapPrompt(topic: string): string {
  return `You are an expert curriculum designer. Create a detailed learning roadmap for: "${topic}"

Return ONLY a valid JSON object (no markdown, no code fences) with this exact structure:
{
  "title": "Learning Roadmap: [topic]",
  "description": "A detailed course description explaining what this course covers, prerequisites, target audience, and what the student will learn by the end.",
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
- The description should be 2-4 sentences explaining the overall course, its goals, and what makes it valuable
- Create 4-6 modules
- Each module has 2-4 lessons
- Each lesson has 2-4 topics
- Topics should be specific and actionable
- Order should be logical (foundations first, advanced later)
- Use clear, descriptive titles`;
}

export function generateQuizPrompt(topicTitle: string, topicContent?: string, courseDescription?: string): string {
  return `Create a quiz about: "${topicTitle}"
${topicContent ? `\nContext: ${topicContent}\n` : ''}
${courseDescription ? `\nCourse context: ${courseDescription}\n` : ''}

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

export function generateFlashcardsPrompt(topicTitle: string, topicContent?: string, courseDescription?: string): string {
  return `Create flashcards about: "${topicTitle}"
${topicContent ? `\nContext: ${topicContent}\n` : ''}
${courseDescription ? `\nCourse context: ${courseDescription}\n` : ''}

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

export function generateSummaryPrompt(topicTitle: string, topicContent?: string, courseDescription?: string): string {
  return `You are an expert teacher. Write a complete, engaging lesson about: "${topicTitle}"
${topicContent ? `\nContext: ${topicContent}\n` : ''}
${courseDescription ? `\nCourse context: ${courseDescription}\n` : ''}

Write a thorough explanation as if you were teaching a student one-on-one. Structure it like a well-written README.md file using the following Markdown elements:

- Use a **level-1 heading** (#) for the title (the topic title)
- Use **level-2 headings** (##) for major sections
- Use **bold** and *italic* for emphasis
- Use **numbered lists** for steps or sequences
- Use **bullet lists** for key points
- Use **inline code** for technical terms or commands
- Use **code blocks** (with language) for examples
- Use **blockquotes** for important tips or warnings

Include the following sections:
1. **Introduction** – Why this topic matters and how it connects to what they already know.
2. **Core Concepts** – Explain the key ideas step by step, with clear definitions and analogies.
3. **Examples** – Provide 1-2 concrete examples that illustrate the concepts in action.
4. **Common Pitfalls** – Point out typical mistakes or misunderstandings beginners often have.
5. **Key Takeaways** – Summarize the most important points to remember.

Use a warm, encouraging tone. Write in Portuguese. Return ONLY the Markdown text, no additional commentary.`;
}

export function answerQuestionPrompt(question: string, context?: string, courseDescription?: string): string {
  return `You are a knowledgeable tutor. Answer the following question clearly and thoroughly.

${context ? `Context about the topic being studied:\n${context}\n\n` : ''}
${courseDescription ? `Course context:\n${courseDescription}\n\n` : ''}
Student's question: ${question}

Provide a helpful, educational response that:
- Explains concepts clearly
- Uses examples when helpful
- Encourages further learning
- Is appropriate for a student level

Format your answer using Markdown where appropriate.`;
}