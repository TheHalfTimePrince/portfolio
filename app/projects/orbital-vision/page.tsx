import Link from "next/link";

export default function OrbitalVision() {
  return (
    <div className="w-full flex flex-col space-y-16 max-w-screen-md relative pb-32 pt-16">
      <section className="px-4 flex flex-col relative space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-1">
          <h1 className="text-4xl font-semibold">Orbital Vision</h1>
          <p className="text-xs font-mono text-neutral-400">Nov 2024 – Present</p>
        </div>
        <p className="text-sm font-medium text-neutral-400">
          Technical Director — Applied AI &amp; Product Engineering
        </p>

        <p className="text-neutral-200">
          I joined Orbital Vision in an Applied AI capacity, initially focused on
          image-generation model training and prototyping, before moving into
          technical leadership of OV25 — Orbital Vision&apos;s AI, 3D
          configurator, commerce, and developer-platform product. Across the
          role the throughline has been the same: take processes that were
          historically manual and expert-only — 3D configurator setup, material
          authoring, QA, asset discovery — and turn them into safe, agentic,
          AI-assisted systems that the wider team can actually use.
        </p>

        <Link
          href="/"
          className="max-w-fit bg-primary text-primary-foreground px-6 py-2 rounded-md hover:bg-primary/90 transition-colors"
        >
          Go Back
        </Link>

        <h2 className="text-2xl font-semibold pt-4">
          Image-generation model training
        </h2>
        <p className="text-neutral-200">
          I post-trained an internal asset-generation tool on Stable Diffusion
          3.5, developing advanced image-generation workflows with depth and
          Canny ControlNets, prompt conditioning, reference-image control,
          denoise tuning, and guardrailed review loops focused on product
          imagery quality. The goal was reliable, brand-accurate product
          imagery — not just pretty pictures — so the work was as much about
          control and constraints as it was about the base model.
        </p>
        <p className="text-neutral-200">
          I extended this into AI-based material and texture generation, trained
          on Orbital Vision&apos;s 10-year archive of V-Ray materials. That
          meant translating high-fidelity, offline-rendering material knowledge
          into WebGL-compatible PBR textures, shader constraints, and real-time
          browser configurator materials — bridging the gap between studio-grade
          rendering and what runs live in a customer&apos;s browser.
        </p>

        <h2 className="text-2xl font-semibold pt-4">
          Automated evaluation frameworks
        </h2>
        <p className="text-neutral-200">
          To make generation quality measurable rather than subjective, I built
          automated evaluation frameworks for image generation. These ran
          thousands of generated workflow variants across ControlNet strength,
          denoise steps, sampling algorithms, prompt structures, and
          reference-image strategies, then used model-based assessment to score
          visual fidelity, product accuracy, brand alignment, artifacts, and
          commercial usability. This turned &ldquo;does this look right?&rdquo;
          into a repeatable, comparable signal that could guide both the models
          and the workflows around them.
        </p>

        <h2 className="text-2xl font-semibold pt-4">
          Agentic 3D-configurator generation
        </h2>
        <p className="text-neutral-200">
          A large part of the role was leading AI-assisted creation of
          web-based 3D configurators — automating a historically manual process
          complicated by inconsistent 3D model structure, mesh naming, material
          setup, product logic, pricing rules, and customer-specific
          requirements.
        </p>
        <p className="text-neutral-200">
          I developed agentic configurator-setup patterns where users reference{" "}
          <span className="font-mono">@materials</span>,{" "}
          <span className="font-mono">@products</span>,{" "}
          <span className="font-mono">@pricing</span>, and{" "}
          <span className="font-mono">@configurator</span>, describe their
          requirements in natural language, and generate material mappings,
          visibility logic, option dependencies, and pricing conditions — with
          review-before-apply changes so nothing lands unchecked. This replaced
          complex UI that previously required heavy staff training and enormous
          amounts of time with plain human-language commands like
          &ldquo;please update this organisation in this way,&rdquo; backed by
          sandboxed, safe agentic skills and tools.
        </p>

        <h2 className="text-2xl font-semibold pt-4">
          Multimodal 3D understanding
        </h2>
        <p className="text-neutral-200">
          Underpinning that automation, I built a multimodal 3D
          asset-understanding pipeline that renders geometry, vertex data, and
          mesh-level components from multiple viewpoints, then uses Meta vision
          models and Claude Opus to infer component purpose, material groupings,
          and product semantics. In other words, it lets the system look at a
          raw 3D model the way a human technical artist would — and reason about
          what each part is for — which is what makes AI-assisted configurator
          generation possible despite messy, inconsistent source files.
        </p>

        <h2 className="text-2xl font-semibold pt-4">
          High-resolution WebGL capture &amp; automated QA
        </h2>
        <p className="text-neutral-200">
          I built a custom high-resolution WebGL/MSAA capture pipeline for OV25
          configurators, rendering live React Three Fiber scenes into offscreen
          WebGL2 render targets at 4K/8K with GPU-aware multisampling. I then
          used these render pipelines to automate our 3D QA process — saving
          hundreds of hours — by assessing incorrect UV mapping, floating,
          colliding or misaligned meshes, and other visual imperfections.
        </p>
        <p className="text-neutral-200">
          Because this had to run reliably under heavy workloads, I designed the
          capture system for operational safety: persistent browser pools,
          memory cleanup through the Chrome DevTools Protocol, worker queues,
          retry budgets, screenshot fallbacks, graceful shutdown, SQS visibility
          extension, and recoverable task state in DynamoDB. It behaves less like
          a script and more like a resilient distributed service.
        </p>

        <h2 className="text-2xl font-semibold pt-4">
          Centralising a decade of knowledge — the company &ldquo;brain&rdquo;
        </h2>
        <p className="text-neutral-200">
          A decade of company knowledge was scattered across multiple NAS
          drives, cloud storage, separate email accounts, and internal notes. I
          centralised it into a single indexed, embedded, searchable library —
          making 3D roomsets, models, and other assets discoverable by reusing
          the render pipeline to convert 3D files into rendered images, embedding
          them, and adding them to a unified company &ldquo;brain.&rdquo;
        </p>
        <p className="text-neutral-200">
          On top of that, I designed an agentic workflow that goes from a client
          brief, to a lookup in the company brain, to finding a similar-brief
          roomset or 3D model. Where the brief needs reference accessories — a
          lamp, say, or other non-hero background items that can be slightly
          lower quality — it generates them on the fly using an image →
          multi-view synthesis → LRM → surface extraction → mesh/texturing
          pipeline inspired by NVIDIA research, then sends the close-match
          roomset, prebuilt accessories, and the original brief to our 3D
          artists to halve their work.
        </p>

        <h2 className="text-2xl font-semibold pt-4">Production AI platform</h2>
        <p className="text-neutral-200">
          Across all of this, I designed and shipped production multimodal AI
          workflows spanning Claude/Anthropic APIs, Gemini, Veo, OpenAI, Meta
          vision models, Flux, and ComfyUI — including async job orchestration,
          prompt expansion, image troubleshooting, retry/failover handling,
          token ledgers, refunds, safety checks, and usage analytics. These are
          the operational concerns that separate a demo from a product that
          customers depend on.
        </p>

        <h2 className="text-2xl font-semibold pt-4">Leading the team</h2>
        <p className="text-neutral-200">
          I led a team of developers across OV25 implementation, combining
          architecture direction, pair programming, implementation support, and
          technical review to help engineers ship complex agent, configurator,
          pricing, and ecommerce features with confidence. I established reusable
          patterns, clarified ambiguous customer requirements, unblocked
          difficult integrations, and helped the team turn repeated
          implementation problems into stronger platform abstractions.
        </p>

        <Link
          href="/"
          className="max-w-fit bg-primary text-primary-foreground px-6 py-2 rounded-md hover:bg-primary/90 transition-colors"
        >
          Go Back
        </Link>
      </section>
    </div>
  );
}
