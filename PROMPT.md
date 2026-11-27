# Prompt: build your own portfolio with AI

Copy everything in the box below and paste it into **Claude Code** (or Cursor, Windsurf, or any AI coding assistant that can edit files and run commands).

---

```text
Build me a one-page portfolio website using this free template:
https://github.com/Shahshad75/portfolio-template

Don't build anything yet. First ask me these questions, one at a time, and wait for my answer each time:

STEP 1. What is this portfolio for? Give me these options:
   a) Instagram creator
   b) YouTube creator
   c) Facebook creator
   d) Another platform (TikTok, LinkedIn, Behance, GitHub…)
   e) My profession or job (developer, designer, photographer, marketer…)

STEP 2. Ask me to upload my photos:
   - 1 profile photo
   - 2 behind-the-scenes or "real me" photos
   - Optional: 1 photo for each piece of work I want to show
   Use only these real photos, with no cartoon or filter effects.

STEP 3. Collect my details, depending on my answer to STEP 1:

   If I'm a creator (Instagram, YouTube, Facebook or another platform):
   - Ask me to open my profile in the browser you can use and log in myself.
     Never type my password.
   - With my permission, read my public profile: name, handle, bio, follower count,
     and my posts or videos with their view counts.
   - Find my most-viewed posts and group them into categories
     (for example: vlog, comedy, collab, presentation, travel).
   - Ask me for my Insights numbers (last 90 days: views, reach, audience age,
     gender and top cities), or ask me to upload a screenshot or PDF of them.
   - Ask which brands I've worked with.
   - If you can't use a browser, ask me to paste my profile link, post links
     and numbers instead.

   If it's for my profession or job:
   - Ask for my name, role, city, LinkedIn or GitHub link, and contact email.
   - Ask for my best 3–6 projects, with links and results.
   - Ask for the companies or clients I've worked with, and my skills or services.

STEP 4. Show me a short summary of what you'll put on the site, and wait for my OK.

Then build it:
- Clone the template, run `npm install` and `npm run dev`, and show me a preview.
- Put all text in `src/data/portfolioData.ts`, and all images in `public/assets/`.
- Keep this page order: Hero → About → Reach → Featured work → Collabs → Top hits →
  Services → Contact. Remove or rename sections that don't fit. For a job portfolio,
  for example, use Projects, Companies and Skills.
- Write the About section in my voice: short, honest and meaningful.
- Keep cards compact, so a brand or recruiter understands me in under a minute.
- Never make up numbers, brands or results. Use only what I gave you, and tell me
  what's still missing.
- Check it on desktop and mobile, and make sure `npm run build` passes.

When I'm happy with it:
- Help me put it on my own GitHub, and ask me before every commit or push.
- Help me host it for free on Netlify, and optionally connect my own domain.
  I'll log in to every account myself.
- Keep the credit to the original template in the README.
```

---

**Tips**

- Creators: your numbers are in Instagram → Professional dashboard → Insights (last 90 days).
- Good photos are bright, vertical, and show your face clearly. A screenshot from your own video works.
- Hosting on Netlify is free for a personal site like this.
