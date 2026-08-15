# Slide Layouts, Motion Effects & HTML Patterns

This reference contains production-grade HTML/CSS patterns, typographic hierarchy, animation classes, and authoring guidelines for decks matching the visual standards of Higgsfield, Apple, and Linear.

---

## 1. Slide Anatomy

Each slide is defined by a `<section class="slide">` containing audience-facing content and a dedicated `<aside class="notes">` for the speaker teleprompter:

```html
<section class="slide center-slide">
  <div class="kicker motion-reveal">01 · THE STATUS QUO</div>
  <h1 class="h1 motion-blur delay-1">AI video generation is solved.<br><span style="color: var(--accent)">Distribution is not.</span></h1>
  <p class="lede motion-blur delay-2">We built the cameras. But nobody built the factory.</p>
  
  <aside class="notes">
    <p>Every single week a new video foundation model drops. But the core bottleneck for paying agencies isn't generation speed — it's managing 50 output variants across multi-channel distribution.</p>
  </aside>
</section>
```

---

## 2. Layout Catalog

### A. Title / Hero Cover
```html
<section class="slide center-slide">
  <div class="kicker motion-reveal">PRODUCT STRATEGY 2026</div>
  <h1 class="h1 motion-blur delay-1" style="font-size: 84px;">The Creation<br><span style="color: var(--accent)">Factory</span></h1>
  <p class="lede motion-blur delay-2">From raw prompt to multi-channel revenue pipeline.</p>
  <div class="motion-blur delay-3 interactive-chip mt-l">
    <span style="color: var(--accent); font-family: 'Space Grotesk'; font-weight: 600;">@Author · Product Lead</span>
  </div>
  <aside class="notes">
    <p>Welcome everyone. Today we are walking through the transition from an AI sandbox tool into an automated enterprise revenue engine.</p>
  </aside>
</section>
```

### B. Massive Metric Impact (200px Stat)
```html
<section class="slide center-slide">
  <div class="kicker motion-reveal">CHURN BOTTLENECK</div>
  <div class="huge-text motion-blur delay-1 red">68%</div>
  <h2 class="h2 motion-blur delay-2">of pro users abandon before export.</h2>
  <aside class="notes">
    <p>68% of paying power creators drop off right at post-processing. We aren't losing them in generation; we lose them during manual asset formatting.</p>
  </aside>
</section>
```

### C. Split Comparison (Before vs. After)
```html
<section class="slide center-slide">
  <div class="kicker motion-reveal">PARADIGM SHIFT</div>
  <h2 class="h2 motion-reveal">The Workflow Transition</h2>
  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 32px; width: 80%; margin-top: 40px;" class="motion-blur delay-1">
    <div style="background: var(--bg-panel); border: 1px solid var(--border); border-left: 4px solid var(--accent-2); border-radius: 12px; padding: 32px; text-align: left;">
      <div style="color: var(--accent-2); font-weight: 700; font-family: 'Space Grotesk'; margin-bottom: 12px;">BEFORE (STATUS QUO)</div>
      <p style="color: var(--text-muted); line-height: 1.6; font-size: 20px;">Manual downloads · Broken aspect ratios · 4 hours per creative · Zero brand kit consistency.</p>
    </div>
    <div style="background: var(--bg-panel); border: 1px solid var(--border); border-left: 4px solid var(--accent); border-radius: 12px; padding: 32px; text-align: left;">
      <div style="color: var(--accent); font-weight: 700; font-family: 'Space Grotesk'; margin-bottom: 12px;">AFTER (FACTORY PIPELINE)</div>
      <p style="color: var(--text-main); line-height: 1.6; font-size: 20px;">1-Click batch export · Auto-reframe 9:16 / 16:9 · Direct TikTok & Meta Ads push · 4 minutes total.</p>
    </div>
  </div>
  <aside class="notes">
    <p>On the left is the friction agencies endure today. On the right is our pipeline, removing 90% of operational overhead.</p>
  </aside>
</section>
```

### D. Animated SVG Architecture / Pipeline
```html
<section class="slide center-slide">
  <div class="kicker motion-reveal">SYSTEM ARCHITECTURE</div>
  <div class="illu-container motion-reveal" style="margin-bottom: 32px;">
    <svg width="240" height="240" viewBox="0 0 240 240" fill="none" class="ambientFloat">
      <rect x="20" y="20" width="200" height="200" rx="24" stroke="var(--accent)" stroke-width="3" stroke-dasharray="8 8" class="svg-pop"/>
      <circle cx="120" cy="120" r="50" fill="var(--bg-panel)" stroke="var(--text-main)" stroke-width="3"/>
      <path d="M60 120 H180" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" class="svg-path-draw"/>
      <path d="M120 60 V180" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" class="svg-path-draw" style="animation-delay: 0.3s;"/>
    </svg>
  </div>
  <h2 class="h2 motion-blur delay-1">The Unified Engine Architecture</h2>
  <aside class="notes">
    <p>The system decouples ingestion, multi-model execution, and automated webhook distribution into three isolated micro-layers.</p>
  </aside>
</section>
```

### E. Roadmap & Execution Phases
```html
<section class="slide center-slide">
  <div class="kicker motion-reveal">EXECUTION</div>
  <h2 class="h2 motion-reveal">Implementation Roadmap</h2>
  <div style="text-align: left; margin-top: 36px; width: 65%; font-size: 22px; line-height: 1.6;" class="motion-blur delay-1">
    <div style="padding: 18px 24px; border-left: 4px solid var(--accent); margin-bottom: 16px; background: var(--bg-panel); border-radius: 0 10px 10px 0;">
      <b style="color: var(--text-main); font-family: 'Space Grotesk'; font-size: 24px;">Phase 1: Factory Core (Month 1-2)</b><br>
      <span style="color: var(--text-muted); font-size: 18px;">Brand Kits, CSV Batch Ingestion, Webhook Export.</span>
    </div>
    <div style="padding: 18px 24px; border-left: 4px solid var(--border); margin-bottom: 16px; background: var(--bg-panel); border-radius: 0 10px 10px 0;">
      <b style="color: var(--text-main); font-family: 'Space Grotesk'; font-size: 24px;">Phase 2: Monetization & B2B API (Month 3-4)</b><br>
      <span style="color: var(--text-muted); font-size: 18px;">Public Developer API, Enterprise Tier, SLA contracts.</span>
    </div>
    <div style="padding: 18px 24px; border-left: 4px solid var(--border); background: var(--bg-panel); border-radius: 0 10px 10px 0;">
      <b style="color: var(--text-main); font-family: 'Space Grotesk'; font-size: 24px;">Phase 3: Global Expansion (Month 5-6)</b><br>
      <span style="color: var(--text-muted); font-size: 18px;">Asian Market Localization (JP/KR), Creator Marketplace.</span>
    </div>
  </div>
  <aside class="notes">
    <p>Three structured phases: Phase 1 stops retention churn, Phase 2 monetizes API volume, Phase 3 drives international scale.</p>
  </aside>
</section>
```

---

## 3. CSS Micro-Motion Framework

```css
@keyframes slideUpFade {
  0% { opacity: 0; transform: translateY(24px) scale(0.98); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes blurReveal {
  0% { opacity: 0; filter: blur(12px); transform: translateY(10px); }
  100% { opacity: 1; filter: blur(0px); transform: translateY(0); }
}

@keyframes floatSmooth {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-8px) rotate(1deg); }
}

@keyframes pathDraw {
  0% { stroke-dashoffset: 400; }
  100% { stroke-dashoffset: 0; }
}

.motion-reveal {
  animation: slideUpFade 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}

.motion-blur {
  animation: blurReveal 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  opacity: 0;
}

.ambientFloat {
  animation: floatSmooth 5s ease-in-out infinite;
}

.svg-path-draw {
  stroke-dasharray: 400;
  stroke-dashoffset: 400;
  animation: pathDraw 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.delay-1 { animation-delay: 0.12s; }
.delay-2 { animation-delay: 0.25s; }
.delay-3 { animation-delay: 0.4s; }

.interactive-chip {
  display: inline-block;
  padding: 10px 20px;
  border-radius: 32px;
  background: var(--bg-panel);
  border: 1px solid var(--border);
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), 
              box-shadow 0.2s cubic-bezier(0.2, 0.8, 0.2, 1),
              border-color 0.2s ease;
}
.interactive-chip:hover {
  transform: translateY(-2px);
  border-color: var(--accent);
  box-shadow: 0 8px 24px rgba(209, 254, 23, 0.15);
}
```

---

## 4. Speaker Script Writing Rules

1. **Conversational Cues Over Essays**: Write natural oral language ("Look at what happens here", "Why is this the fatal flaw?", "Here is the reality").
2. **Bold Semantic Anchors**: Bold the core 2–3 words in every paragraph so the speaker's eyes can lock onto them instantly.
3. **Pacing of 50–120 Words**: Matches 20–30 seconds per slide delivery.
4. **Transition Bridges**: Every note must end with a conversational link to the following slide ("And that brings us directly to...").
