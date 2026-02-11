import OpenAI from "openai";

// route handles let us create API logic
//post api/anilyzeImage

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});



export async function POST(req: Request) {
    try {
      const { imageUrl } = await req.json();

      const apiKey = process.env.OPENAI_API_KEY;
      if (!apiKey) {
        console.error("OPENAI_API_KEY is not set");
      };
  
      const response = await openai.chat.completions.create({
        model: "gpt-4.1-mini",
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: "What is in this image?" },
              {
                type: "image_url",
                image_url: {
                  url: imageUrl,
                },
              },
            ],
          },
        ],
        max_tokens: 500,
      });
  
      return Response.json({
        result: response.choices[0].message.content,
      });
  
    } catch (error) {
      console.error(error);
      return Response.json(
        { error: "Failed to analyze image" },
        { status: 500 }
      );
    }
  }
