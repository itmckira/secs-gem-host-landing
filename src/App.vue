<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t, locale, tm } = useI18n();

const scrollTo = (id) => {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const switchLang = () => {
  locale.value = locale.value === "zh" ? "en" : "zh";
};

// Computed properties for arrays/objects
const advantages = computed(() => tm('advantages.items'));
const hostKpiItems = computed(() => tm('hostKpi.items'));
const minimumItems = computed(() => tm('minimum.items'));
const comparisonItems = computed(() => tm('comparison.items'));
const roadmapPhases = computed(() => tm('roadmap.phases'));
const faqItems = computed(() => tm('faq.items'));

// Version and year
const version = '1.0.0';
const currentYear = new Date().getFullYear();
const startYear = 2025;
const yearRange = computed(() => {
  return startYear === currentYear ? startYear : `${startYear}-${currentYear}`;
});
</script>

<template>
  <div class="page">
    <header class="topbar">
      <div class="brand">
        <div class="logo-dot"></div>
        <div>
          <div class="brand-name">{{ t('brand') }}</div>
          <div class="brand-sub">{{ t('brandSub') }}</div>
        </div>
      </div>

      <nav class="nav">
        <button class="nav-link" @click="scrollTo('#advantages')">{{ t('nav.advantages') }}</button>
        <button class="nav-link" @click="scrollTo('#kpi')">{{ t('nav.kpi') }}</button>
        <button class="nav-link" @click="scrollTo('#minimum')">{{ t('nav.minimum') }}</button>
        <button class="nav-link" @click="scrollTo('#compare')">{{ t('nav.compare') }}</button>
        <button class="nav-link" @click="scrollTo('#roadmap')">{{ t('nav.roadmap') }}</button>
        <button class="nav-link" @click="scrollTo('#faq')">{{ t('nav.faq') }}</button>
      </nav>

      <div class="actions">
        <button class="btn ghost" @click="switchLang">
          {{ locale === "zh" ? "EN" : "中" }}
        </button>
        <a class="btn primary" href="#" @click.prevent="scrollTo('#cta')">
          {{ t('ctaSecondary') }}
        </a>
      </div>
    </header>

    <main class="main">
      <!-- HERO -->
      <section class="hero">
        <div class="hero-left">
          <div class="badge">{{ t('badge') }}</div>
          <h1 class="h1">{{ t('title') }}</h1>
          <p class="lead">{{ t('subtitle') }}</p>

          <div class="hero-ctas">
            <a class="btn primary" href="#" @click.prevent="scrollTo('#cta')">{{ t('ctaSecondary') }}</a>
            <a class="btn" href="#" @click.prevent="scrollTo('#roadmap')">{{ t('ctaPrimary') }}</a>
          </div>

          <div class="kpi-grid">
            <div class="kpi">
              <div class="kpi-label">{{ t('kpis.mttr.label') }}</div>
              <div class="kpi-value">{{ t('kpis.mttr.value') }}</div>
            </div>
            <div class="kpi">
              <div class="kpi-label">{{ t('kpis.oee.label') }}</div>
              <div class="kpi-value">{{ t('kpis.oee.value') }}</div>
            </div>
            <div class="kpi">
              <div class="kpi-label">{{ t('kpis.downtime.label') }}</div>
              <div class="kpi-value">{{ t('kpis.downtime.value') }}</div>
            </div>
            <div class="kpi">
              <div class="kpi-label">{{ t('kpis.trace.label') }}</div>
              <div class="kpi-value">{{ t('kpis.trace.value') }}</div>
            </div>
          </div>
        </div>

        <div class="hero-right">
          <div class="panel">
            <div class="panel-title">{{ t('panel.title') }}</div>
            <svg viewBox="0 0 760 360" class="svg">
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="currentColor" stop-opacity="0.22"/>
                  <stop offset="1" stop-color="currentColor" stop-opacity="0.03"/>
                </linearGradient>
              </defs>

              <rect x="18" y="34" width="210" height="92" rx="14" fill="url(#g)" />
              <text x="42" y="72" class="svg-h">{{ t('panel.equipment') }}</text>
              <text x="42" y="98" class="svg-p">{{ t('panel.equipmentSub') }}</text>

              <rect x="275" y="34" width="210" height="92" rx="14" fill="url(#g)" />
              <text x="299" y="72" class="svg-h">{{ t('panel.secsGem') }}</text>
              <text x="299" y="98" class="svg-p">{{ t('panel.secsGemSub') }}</text>

              <rect x="532" y="34" width="210" height="92" rx="14" fill="url(#g)" />
              <text x="556" y="72" class="svg-h">{{ t('panel.host') }}</text>
              <text x="556" y="98" class="svg-p">{{ t('panel.hostSub') }}</text>

              <rect x="18" y="152" width="724" height="84" rx="14" fill="url(#g)" />
              <text x="42" y="198" class="svg-h">{{ t('panel.dataPlatform') }}</text>
              <text x="42" y="222" class="svg-p">{{ t('panel.dataPlatformSub') }}</text>

              <rect x="18" y="256" width="352" height="84" rx="14" fill="url(#g)" />
              <text x="42" y="302" class="svg-h">{{ t('panel.decision') }}</text>
              <text x="42" y="326" class="svg-p">{{ t('panel.decisionSub') }}</text>

              <rect x="390" y="256" width="352" height="84" rx="14" fill="url(#g)" />
              <text x="414" y="302" class="svg-h">{{ t('panel.control') }}</text>
              <text x="414" y="326" class="svg-p">{{ t('panel.controlSub') }}</text>

              <path d="M228 80 L275 80" class="svg-arrow"/>
              <path d="M485 80 L532 80" class="svg-arrow"/>
              <path d="M122 126 L122 152" class="svg-arrow"/>
              <path d="M380 126 L380 152" class="svg-arrow"/>
              <path d="M640 126 L640 152" class="svg-arrow"/>
              <path d="M196 236 L196 256" class="svg-arrow"/>
              <path d="M566 236 L566 256" class="svg-arrow"/>
              <path d="M370 298 L390 298" class="svg-arrow"/>
            </svg>
            <div class="panel-foot">
              {{ t('panel.footer') }}
            </div>
          </div>
        </div>
      </section>

      <!-- ADVANTAGES -->
      <section id="advantages" class="section">
        <div class="section-head">
          <h2>{{ t('advantages.title') }}</h2>
          <p class="muted">{{ t('advantages.subtitle') }}</p>
        </div>

        <div class="card-grid">
          <article class="card" v-for="(a, i) in advantages" :key="i">
            <h3>{{ a.title }}</h3>
            <p>{{ a.desc }}</p>
          </article>
        </div>
      </section>

      <!-- A) KPI TABLE -->
      <section id="kpi" class="section">
        <div class="section-head">
          <h2>{{ t('hostKpi.title') }}</h2>
          <p class="muted">{{ t('hostKpi.subtitle') }}</p>
        </div>

        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>{{ t('hostKpi.headers.feature') }}</th>
                <th>{{ t('hostKpi.headers.gem') }}</th>
                <th>{{ t('hostKpi.headers.impact') }}</th>
                <th>{{ t('hostKpi.headers.benefit') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, i) in hostKpiItems" :key="i">
                <td class="td-strong">{{ row.feature }}</td>
                <td>{{ row.gem }}</td>
                <td><span class="pill">{{ row.impact }}</span></td>
                <td class="td-muted">{{ row.benefit }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- B) MINIMUM SET -->
      <section id="minimum" class="section">
        <div class="section-head">
          <h2>{{ t('minimum.title') }}</h2>
          <p class="muted">{{ t('minimum.subtitle') }}</p>
        </div>

        <div class="bucket-grid">
          <div class="bucket" v-for="(b, i) in minimumItems" :key="i">
            <div class="bucket-title">{{ b.category }}</div>
            <ul class="bucket-list">
              <li v-for="(it, j) in b.items" :key="j">{{ it }}</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- C) COMPARISON -->
      <section id="compare" class="section">
        <div class="section-head">
          <h2>{{ t('comparison.title') }}</h2>
          <p class="muted">{{ t('comparison.subtitle') }}</p>
        </div>

        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>{{ t('comparison.headers.topic') }}</th>
                <th>{{ t('comparison.headers.secsGem') }}</th>
                <th>{{ t('comparison.headers.customApi') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(c, i) in comparisonItems" :key="i">
                <td class="td-strong">{{ c.topic }}</td>
                <td>{{ c.secsGem }}</td>
                <td class="td-muted">{{ c.customApi }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ROADMAP -->
      <section id="roadmap" class="section">
        <div class="section-head">
          <h2>{{ t('roadmap.title') }}</h2>
          <p class="muted">{{ t('roadmap.subtitle') }}</p>
        </div>

        <div class="roadmap">
          <div class="phase" v-for="(r, i) in roadmapPhases" :key="i">
            <div class="phase-title">{{ r.phase }}</div>
            <ul class="phase-list">
              <li v-for="(it, j) in r.items" :key="j">{{ it }}</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section id="faq" class="section">
        <div class="section-head">
          <h2>{{ t('faq.title') }}</h2>
        </div>

        <div class="faq">
          <details class="faq-item" v-for="(f, i) in faqItems" :key="i">
            <summary>{{ f.q }}</summary>
            <div class="faq-a">{{ f.a }}</div>
          </details>
        </div>
      </section>

      <!-- CTA -->
      <section id="cta" class="cta">
        <div class="cta-box">
          <h2>{{ t('cta.title') }}</h2>
          <p class="muted">{{ t('cta.desc') }}</p>
          <div class="cta-actions">
            <a class="btn primary" href="#" @click.prevent="scrollTo('#minimum')">{{ t('nav.minimum') }}</a>
            <a class="btn" href="#" @click.prevent="scrollTo('#roadmap')">{{ t('nav.roadmap') }}</a>
          </div>
        </div>
      </section>

      <footer class="footer">
        <div class="footer-left">
          <div class="footer-title">itmc SECS/GEM Host-side Landing</div>
          <div class="footer-sub">
            Built for Fab/Factory Host (MES/EAP) messaging & governance narrative.
          </div>
          <div class="footer-version">
            <span class="muted">© {{ yearRange }} · v{{ version }}</span>
          </div>
        </div>
      </footer>
    </main>
  </div>
</template>
