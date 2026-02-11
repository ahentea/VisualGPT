## Image AI Analyzer

A small Next.js app that lets you **upload an image** and sends it to an API route backed by OpenAI to get a natural-language description from an LLM.

### Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript / React
- **Styling**: Tailwind CSS
- **AI**: OpenAI via `process.env.OPENAI_API_KEY`

### Project Structure (high level)

- `src/app/page.tsx` – Server component entry that renders the client app.
- `src/components/ImageAnalyzerApp.tsx` – Main client component with state and API calls.
- `src/components/ImageAnalyzerHeader.tsx` – Title and subtitle.
- `src/components/ImagePreview.tsx` – Uploaded image preview.
- `src/components/UploadBox.tsx` – File input + submit button.
- `src/components/ResultBox.tsx` – Shows the AI response.
- `src/app/api/analizeimage/route.ts` – API route that receives the base64 image and calls OpenAI.

### Getting Started

1. **Install dependencies**

```bash
yarn install
# or
npm install
```

2. **Configure environment**

Create `.env.local` in the project root:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

3. **Run the dev server**

```bash
yarn dev
# or
npm run dev
```

Then open `http://localhost:3000` in your browser.

### Usage

1. Upload an image using the file picker.
2. Click **Analyze Image**.
3. Wait for the AI description to appear in the result box.

### Notes

- The OpenAI API key is **never exposed to the client**; it is only read in server-side code (API route).
- Environment files like `.env.local` are ignored by Git via the existing `.gitignore`.
