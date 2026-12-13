# Cheah Chern Eu

**AI & Cloud Solution Architect · Kuala Lumpur, Malaysia**

I design cloud infrastructure and build AI systems that teams use in production. This portfolio lets you follow a prompt through a language model, inspect a document search pipeline and explore how an application switches clouds during an outage.

**[Open the live portfolio](https://euthopia.github.io/portfolio-cheah/)** · [Download CV](https://euthopia.github.io/portfolio-cheah/Cheah-Chern-Eu-CV.pdf) · [Download the offline version](https://github.com/euthopia/portfolio-cheah/raw/refs/heads/main/docs/portfolio.zip) · [Architecture playground](https://euthopia.github.io/portfolio-cheah/#playground) · [Selected work](https://euthopia.github.io/portfolio-cheah/#work) · [LinkedIn](https://www.linkedin.com/in/cheah-chern-eu-48b3ba132/)

For offline viewing, unzip the download and open `index.html` in a browser. Keep the extracted files together. The demos run locally without an account, API key or cloud connection.

[![Portfolio homepage with an interactive orange sculpture beside Cheah Chern Eu’s introduction](docs/portfolio.webp)](https://euthopia.github.io/portfolio-cheah/)

## Architecture playground

Select [**Explore in 3D**](https://euthopia.github.io/portfolio-cheah/#playground), choose a system and press **Trace a request**. The active component lights up as each step explains a design decision. Select a component to pause the walkthrough and inspect it at your own pace.

![Animated inference walkthrough showing the gateway, queue, accelerator and response stream](docs/inference.gif)

| Scenario | What to explore |
| --- | --- |
| **Inference** | Why grouping prompts can improve throughput while making a user wait longer for the first token. |
| **Retrieval** | How an application finds relevant passages, enforces document access and keeps source references with the answer. |
| **Multi-cloud** | How a router responds to failed health checks and what an operator should verify before switching traffic back. |

These are illustrative simulations. Each runs entirely in the browser using a predefined sequence.

Drag the model to orbit it, or focus it and use the arrow keys. The reset control restores the camera. The homepage also offers three rotating forms, a motion pause control and light and dark themes. The site respects the system preference for reduced motion.

## Selected work

At Huawei Malaysia, I work with customers on AI deployments, cloud assessments and migrations. I built an internal AI platform that eight solution architects use to prepare designs in hours instead of days. Before moving into architecture, I built document processing pipelines, deployed a 32-billion-parameter language model and monitored model serving on Kubernetes.

- **[Cloud Architecture Draw.io Skills](https://github.com/euthopia/cloud-architecture-drawio-skills)** maps requirements to Huawei Cloud services and generates editable diagrams with checks for network boundaries.
- **[Huawei Product Slides](https://github.com/euthopia/hw-ppt-skill)** supports bilingual technical presentations, layout checks and export to editable PowerPoint files or PDF.

## Run locally

Use Node.js 22 or later with npm. The build was tested with Node.js 24.

```sh
git clone https://github.com/euthopia/portfolio-cheah.git
cd portfolio-cheah
npm ci
npm start
```

Open the local URL printed in the terminal. Restart the command after changing static HTML or CSS.

For a production build, run `npm run build` and serve the contents of `dist/` from a static host. The build bundles the scripts and copies local fonts, their licences and static assets into that directory.

## How it works

Three.js handles 3D coordinates and camera rotation. Canvas 2D draws the projected geometry, so the scenes work without a WebGL context. GSAP ScrollTrigger connects scrolling to the sculpture and page transitions. Motion animates smaller interactions.

| Source | Responsibility |
| --- | --- |
| [public/index.html](public/index.html) | Profile, projects, career history and contact links |
| [src/main.js](src/main.js) | Sculpture, navigation, themes and scroll choreography |
| [src/playground.js](src/playground.js) | Scenario content, request playback and keyboard controls |
| [src/scene.js](src/scene.js) | Component geometry, depth sorting, lighting and circuit paths |
| [src/ribbons.js](src/ribbons.js) | Animated helix in the contact section |
| [build.mjs](build.mjs) | Static build and local development server |

## Contact

For AI infrastructure, cloud architecture or technical collaborations, reach me at [cheah.c.eu@gmail.com](mailto:cheah.c.eu@gmail.com) or on [LinkedIn](https://www.linkedin.com/in/cheah-chern-eu-48b3ba132/).
