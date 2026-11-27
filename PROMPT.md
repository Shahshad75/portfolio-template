# Prompt: build your own portfolio with an AI coding assistant

Paste the prompt below into an AI coding assistant that can edit files and run commands, such as Claude Code, Cursor or Windsurf.

---

```text
I want my own one-page portfolio website, built from this free template:
https://github.com/Shahshad75/portfolio-template

Before you write any code, interview me. Ask these questions one or two at a time and wait for my answers:

1. What is this portfolio for? (for example: brand collabs as a content creator / getting a job / freelancing / a mix)
2. Who will see it most? (brands and agencies, recruiters, clients, followers)
3. My basics: name, one-line intro, city, the platforms I'm on (Instagram, YouTube, LinkedIn, Facebook, GitHub, Behance…), and my contact email.
4. My numbers: followers, views or reach in the last 90 days, audience age, gender and top cities (from my platform insights), or for a job: years of experience, key results.
5. My categories of work, and my single best piece in each one (a link to the post, project or case study).
6. My top-performing posts or projects, with links and numbers.
7. Brands or companies I've worked with.
8. What I offer (services or roles), and whether to show prices.
9. Whether I want the "Book me" section (people book a free day of mine for an experience), and which day that is.
10. Photos: a profile photo, two behind-the-scenes photos, and for each featured piece either an image I'll give you or permission to grab a frame from my video.

Then build it:

- Clone the template into a new folder and run it locally (npm install, npm run dev).
- Put all text into src/data/portfolioData.ts and src/data/bookingData.ts. Do not scatter text across components.
- Keep this page order: Hero → About → Reach → Featured work → Collabs → Top hits → Book me (optional) → Services → Contact. Remove sections that don't fit my goal. For a job portfolio, rename them, for example "Featured work" to "Projects", "Collabs" to "Companies", "Services" to "Skills".
- Write the About section in my own voice: who I am, my reach or results, and what I'm working on now. Keep it honest and short.
- Use original photos (no cartoon filters). Thumbnails should show my face clearly.
- Keep the cards compact: a visitor should get it in under a minute.
- Never invent numbers, brands or results. Use only what I give you, and clearly mark anything still missing.
- Check it on desktop and mobile, run npm run build, and show me a preview.

When I'm happy with it:

- Help me push it to my own GitHub repo, but ask before every commit or push.
- Help me host it free on Netlify (import from GitHub, enable Forms for the enquiry form, optional custom domain). I will sign in to accounts myself.
- Keep the credit line to the original design in the README.
```

---

**Tips**

- Take your numbers from Instagram → Professional dashboard → Insights (last 90 days).
- Good thumbnails are vertical, bright, with your face clearly visible. A screenshot from your own video works.
- Netlify is free for a personal site like this, and so are its booking enquiries (up to 100 a month).
