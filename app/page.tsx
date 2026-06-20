import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full flex flex-col space-y-16 max-w-screen-md relative pb-32">
      <div className="aspect-video max-h-[40rem] w-full relative shadow-[inset_0_0_100px_100px_rgba(255,255,255,0.5)]">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-background/70 z-10"></div>
        <Image
          src="/mt-hero.png"
          alt="Hero Image"
          fill
          className="object-cover invert-0"
        />
      </div>

      <section className="px-4 relative">
        <h1 className="text-4xl font-semibold mb-2">Ziggy Baker</h1>
        <p className="text-sm mb-1 font-medium">Forward-Deployed Engineer</p>
        <p className="text-sm mb-8 font-medium text-neutral-400">
          Applied AI &amp; Product Engineering
        </p>

        <p className="mb-6 text-neutral-200">
          I&apos;m a forward-deployed engineer working where applied-AI research
          meets shipped product. I embed with teams to turn ambiguous,
          real-world problems into production systems — agentic workflows,
          multimodal generation pipelines, 3D and WebGL tooling, and the
          evaluation harnesses that keep them reliable.
        </p>
        <p className="mb-8 text-neutral-200">
          Today I lead Applied AI &amp; Product Engineering at{" "}
          <Link href="/projects/orbital-vision" className="underline">
            Orbital Vision
          </Link>
          . Before that I founded and ran{" "}
          <Link href="/projects/websites-for-florists" className="underline">
            Petal
          </Link>
          , a florist-native, multi-tenant alternative to Shopify.
        </p>

        <p className="text-xs mb-8 font-medium font-mono text-neutral-400">
          claude / anthropic api · python · typescript · next.js · react three
          fiber · webgl2 · comfyui · stable diffusion 3.5 · controlnet · aws (sqs
          · dynamodb) · firebase · postgres · clickhouse · stripe · embeddings ·
          docker · git
        </p>

        <a
          href="mailto:ziggybaker123@gmail.com"
          className="relative bg-primary text-primary-foreground px-6 py-2 rounded-md hover:bg-primary/90 transition-colors"
        >
          Contact Me
        </a>
      </section>

      {/* ───────────────────────── Orbital Vision ───────────────────────── */}
      <section className="px-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1 mb-2">
          <h2 className="text-3xl font-semibold">Orbital Vision</h2>
          <p className="text-xs font-mono text-neutral-400">
            Nov 2024 – Present
          </p>
        </div>
        <p className="text-sm mb-6 font-medium text-neutral-400">
          Technical Director — Applied AI &amp; Product Engineering
        </p>

        <p className="mb-4 text-neutral-200">
          I joined Orbital Vision as an Applied AI engineer training
          image-generation models, then moved into technical leadership of OV25
          — Orbital Vision&apos;s AI, 3D configurator, commerce and
          developer-platform product. The throughline of my work there is taking
          historically manual, expert-only processes and turning them into
          safe, agentic, AI-assisted systems. A breakdown of everything
          I&apos;ve built and led:
        </p>

        <div className="space-y-6 mb-6">
          <div>
            <h3 className="text-base font-semibold mb-2">
              Applied AI &amp; generative imaging
            </h3>
            <ul className="pl-6 text-neutral-300 list-disc text-sm list-outside space-y-2">
              <li>
                Post-trained an internal asset-generation model on Stable
                Diffusion 3.5 — depth/Canny ControlNets, prompt conditioning,
                reference-image control, denoise tuning, and guardrailed review
                loops for product-image quality.
              </li>
              <li>
                Built AI material and texture generation trained on Orbital
                Vision&apos;s 10-year V-Ray archive, translating high-fidelity
                offline-render material knowledge into WebGL-compatible PBR
                textures and real-time browser configurator materials.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-2">
              Evaluation &amp; generative quality
            </h3>
            <ul className="pl-6 text-neutral-300 list-disc text-sm list-outside space-y-2">
              <li>
                Built automated evaluation frameworks running thousands of
                generated variants across ControlNet strength, denoise steps,
                sampling algorithms, prompt structures, and reference-image
                strategies — with model-based scoring of visual fidelity,
                product accuracy, brand alignment, artifacts, and commercial
                usability.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-2">
              Agentic 3D-configurator generation
            </h3>
            <ul className="pl-6 text-neutral-300 list-disc text-sm list-outside space-y-2">
              <li>
                Led AI-assisted creation of web-based 3D configurators —
                automating a historically manual process complicated by
                inconsistent model structure, mesh naming, material setup,
                pricing rules, and customer-specific logic.
              </li>
              <li>
                Designed agentic setup patterns where users reference
                <span className="font-mono"> @materials</span>,
                <span className="font-mono"> @products</span>,
                <span className="font-mono"> @pricing</span> and
                <span className="font-mono"> @configurator</span> in natural
                language to generate material mappings, visibility logic, option
                dependencies and pricing conditions — all with review-before-apply
                diffs.
              </li>
              <li>
                Replaced complex UI that required heavy staff training with
                plain-language commands backed by sandboxed, safe agentic skills
                and tools.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-2">
              Multimodal 3D understanding
            </h3>
            <ul className="pl-6 text-neutral-300 list-disc text-sm list-outside space-y-2">
              <li>
                Built a multimodal 3D asset-understanding pipeline that renders
                geometry, vertex data, and mesh-level components from multiple
                viewpoints, using Meta vision models and Claude Opus to infer
                component purpose, material groupings, and product semantics for
                AI-assisted configurator generation.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-2">
              High-resolution WebGL capture &amp; automated QA
            </h3>
            <ul className="pl-6 text-neutral-300 list-disc text-sm list-outside space-y-2">
              <li>
                Built a custom WebGL/MSAA capture pipeline rendering live React
                Three Fiber scenes into offscreen WebGL2 render targets at 4K/8K
                with GPU-aware multisampling.
              </li>
              <li>
                Used those render pipelines to automate 3D QA — detecting
                incorrect UV mapping, floating, colliding or misaligned meshes,
                and other visual imperfections — saving hundreds of hours.
              </li>
              <li>
                Hardened the capture system for operational safety under heavy
                workloads: persistent browser pools, CDP-driven memory cleanup,
                worker queues, retry budgets, screenshot fallbacks, graceful
                shutdown, SQS visibility extension, and recoverable task state in
                DynamoDB.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-2">
              The company &ldquo;brain&rdquo;
            </h3>
            <ul className="pl-6 text-neutral-300 list-disc text-sm list-outside space-y-2">
              <li>
                Centralised a decade of company knowledge — scattered across NAS
                drives, cloud storage, email accounts and internal notes — into a
                single indexed, embedded, searchable library, reusing the render
                pipeline to convert 3D files into rendered images, embed them,
                and make roomsets, models, and assets discoverable.
              </li>
              <li>
                Designed an agentic brief → retrieval → generation workflow: take
                a client brief, find a close-match roomset or model in the
                company brain, generate any missing reference accessories on the
                fly (image → multi-view synthesis → LRM → surface extraction →
                mesh/texturing, inspired by NVIDIA research), and hand the
                close match plus prebuilt props to 3D artists — halving their
                work.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-2">
              Production AI platform
            </h3>
            <ul className="pl-6 text-neutral-300 list-disc text-sm list-outside space-y-2">
              <li>
                Designed and shipped production multimodal AI workflows across
                Claude/Anthropic, Gemini, Veo, OpenAI, Meta vision models, Flux
                and ComfyUI — async job orchestration, prompt expansion,
                retry/failover handling, token ledgers, refunds, safety checks,
                and usage analytics.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-2">
              Technical leadership
            </h3>
            <ul className="pl-6 text-neutral-300 list-disc text-sm list-outside space-y-2">
              <li>
                Led a team of engineers across OV25 — architecture direction,
                pair programming, implementation support, and technical review —
                turning repeated implementation problems into stronger,
                reusable platform abstractions.
              </li>
            </ul>
          </div>
        </div>

        <Link
          href="/projects/orbital-vision"
          className="text-sm underline text-neutral-300 hover:text-neutral-100"
        >
          Read the full Orbital Vision breakdown →
        </Link>
      </section>

      {/* ───────────────────────────── Petal ───────────────────────────── */}
      <section className="px-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1 mb-2">
          <h2 className="text-3xl font-semibold">Petal</h2>
          <p className="text-xs font-mono text-neutral-400">2021 – 2026</p>
        </div>
        <p className="text-sm mb-6 font-medium text-neutral-400">Founder / CTO</p>

        <p className="mb-4 text-neutral-200">
          I founded and led Petal, a florist-native, multi-tenant alternative to
          Shopify — storefronts, CMS, analytics, inventory, promotions, regions,
          localisation/i18n, delivery rules, subscriptions, ticketed workshops,
          media, domains, tenant Stripe checkout, onboarding, and operational
          dashboards. Alongside the commerce platform I prototyped agentic
          marketing systems that model each florist&apos;s catalogue, delivery
          zones, seasonality, and brand voice as connected context for
          AI-assisted sales and SEO.
        </p>

        <ul className="pl-6 text-neutral-300 list-disc text-sm list-outside space-y-2 mb-6">
          <li>
            Multi-tenant Next.js platform with CMS-triggered ISR, real-time
            analytics, domain management, checkout with multiple shipping
            methods, subscriptions, and a ticketing system for selling
            workshops.
          </li>
          <li>
            An agentic marketing graph where a single brief expands into
            coordinated product descriptions, SEO landing pages, blog posts,
            email/SMS copy, social captions and ad variants — grounded in live
            pricing, availability and brand tone.
          </li>
          <li>
            Human-in-the-loop approval flows and evaluation passes that score
            AI-generated content for factual consistency against live products,
            inventory and delivery rules — and for hallucination risk — before
            anything goes live.
          </li>
        </ul>

        <ul className="pl-6 text-neutral-400 list-disc text-sm list-outside space-y-2">
          <li>
            <Link className="underline" href="/projects/websites-for-florists">
              Overview
            </Link>
          </li>
          <li>
            <Link
              className="underline"
              href="/projects/websites-for-florists/ecommerce-frontend"
            >
              Ecommerce Frontend
            </Link>
          </li>
          <li>
            <Link
              className="underline"
              href="/projects/websites-for-florists/cms-admin-panel"
            >
              CMS / Admin Panel
            </Link>
          </li>
          <li>
            <Link
              className="underline"
              href="/projects/websites-for-florists/misc-backend"
            >
              Misc Backend
            </Link>
          </li>
        </ul>
      </section>

      {/* ──────────────────────── Earlier projects ──────────────────────── */}
      <section className="px-4">
        <h2 className="text-sm font-semibold mb-4 text-neutral-400">
          Earlier projects · 2023
        </h2>
        <ul className="list-disc list-inside space-y-1 text-xs text-neutral-500">
          <li>
            <Link className="underline" href="/projects/dark-step">
              Dark Step
            </Link>{" "}
            — browser-based step sequencer (Tone.js)
          </li>
          <li>
            <Link className="underline" href="/projects/apis4tokens">
              Apis4Tokens
            </Link>{" "}
            — API-marketplace starter (Next.js, Stripe)
          </li>
          <li>
            <Link className="underline" href="/projects/react-paint">
              React Paint
            </Link>{" "}
            — canvas painting app
          </li>
          <li>
            <Link className="underline" href="/projects/philanthro-threads">
              PhilanthroThreads
            </Link>{" "}
            — charity-driven ecommerce concept
          </li>
          <li>
            <Link className="underline" href="/projects/knowledge-to-forage">
              Knowledge To Forage
            </Link>{" "}
            — foraging knowledge app
          </li>
        </ul>
      </section>
    </div>
  );
}
