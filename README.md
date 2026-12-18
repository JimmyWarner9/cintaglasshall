# Digital Studio

A mobile-friendly portfolio for wedding and event websites, business landing pages, AI-enabled solutions, and custom software engineering.

## Services

- **Wedding and event websites** — digital invitations, galleries, venue information, RSVP flows, and WhatsApp sharing
- **Landing pages and business websites** — responsive pages that introduce a business and make it easy to get in touch
- **AI and automation** — practical AI features and workflow automation
- **Custom software** — web applications, dashboards, APIs, and prototypes

## Featured work

- [Intan Glass Hall](https://intanglasshall.my)
- [Pak Din Dalca](https://pakdindalca.my)

The wedding and event gallery is included on the homepage. Its images are embedded in `index.html`.

## Experience

- Responsive layout with a swipeable portfolio gallery
- Lightweight animated color background and subtle card effects
- Original, synthesized ambient music with play/pause and volume controls
- Respects visitors' reduced-motion settings
- WhatsApp project inquiries

The ambient loop is generated in the browser with the Web Audio API, so it adds no audio download. Visitors must press **Play** before sound starts; it continues while they browse and can be paused or adjusted at any time.

## Run locally

No frontend dependencies are required. From the project directory, run:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Customize

Edit `index.html` to update service descriptions, project links, gallery content, and contact details. The WhatsApp links use the business number `+60 11-1145 2609`.

## Deploy

The project deploys directly to Vercel. Connect this repository to a Vercel project and deploy the `main` branch.
