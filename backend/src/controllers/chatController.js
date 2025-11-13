import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const studentChat = async (req, res) => {
  try {
    const { message } = req.body;
    const user = req.user || null; // if authenticated

    if (!message) {
      return res
        .status(400)
        .json({ success: false, message: "Message is required" });
    }

    // You can customize this system prompt for your use-case
    const systemPrompt = `
You are a helpful chatbot for a website called "FindMyCollege".
You help students with:
- questions about courses and skills (e.g. web dev, data, design)
- general guidance about choosing colleges in Nepal (but no fake admissions)
- basic information about using the website (search, filters, courses, cart).

Be friendly, clear and concise.
If a question is out of scope (e.g. medical, visa, legal), tell them to contact a real advisor.
`;

    const response = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: message,
        },
      ],
    });

    const reply = response.choices[0].message.content;

    res.status(200).json({ success: true, reply });
  } catch (error) {
    console.error("Chat error:", error);
    res
      .status(500)
      .json({ success: false, message: "Error generating reply" });
  }
};
