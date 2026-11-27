# Creator Portfolio Template

A one-page portfolio for content creators, freelancers and job seekers, built so a brand, agency or recruiter understands you in about a minute.

**Stack:** Vite · React 18 · TypeScript · Tailwind CSS · Framer Motion · lucide-react. It can be hosted free on Netlify, which also gives you a free booking inbox through Netlify Forms.

Design based on [Nseconds/portfolia](https://github.com/Nseconds/portfolia), adapted by [@Shahshad75](https://github.com/Shahshad75).

**Want an AI to build yours?** See [PROMPT.md](PROMPT.md).

---

## Page flow

1. **Hero:** name, one-line intro, 4 key numbers, and buttons to see your work, collab with you or follow you.
2. **About:** a short, meaningful self-intro, two real photos, and "how I create".
3. **Reach & audience:** views, viewers, likes, shares, age, gender and top cities.
4. **Featured work:** one compact card per category, using a real frame from each video.
5. **Brand collabs:** logos of brands you've worked with.
6. **The Hits:** your most-reached videos.
7. **Book me:** a playful "product listing" where people can book your free day, with an availability card and an enquiry form.
8. **Services:** what you offer.
9. **Contact.**

## Make it yours

All content lives in **two files**:

| File | What's in it |
|---|---|
| `src/data/portfolioData.ts` | Name, handle, intro, about, numbers, featured work, brands, hits, services, contact |
| `src/data/bookingData.ts` | "Book me" copy, which days are booked, and the enquiry form settings |

Images go in `public/assets/`:

| Folder | What to put there |
|---|---|
| `images/` | Your profile photo (update `CREATOR.profileImage`) |
| `photos/` | Two behind-the-scenes photos for About |
| `covers/` | One frame from each video (vertical, your face clearly visible) |
| `brands/` | Brand logos |

Every placeholder says **YOUR …**, **sample** or **example**, so a quick search shows what's left to replace.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Host it free (Netlify)

1. Push this folder to your own GitHub repo.
2. On netlify.com, choose **Add new project → Import from GitHub**, pick the repo and click **Deploy**. The settings come from `netlify.toml`.
3. Under **Forms**, enable form detection and redeploy once. Booking enquiries will then appear in **Forms → booking-enquiry**.
4. Optional: add email alerts under **Forms → Submission notifications**.
5. Optional: connect your own domain under **Domain management**.
