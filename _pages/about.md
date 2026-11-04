---
layout: page
title: about
permalink: /
description: Academic portfolio & CV of Yousef Akbari • Prospective M.Sc. Candidate in Computer Science (MLOps and Systems for Computer Vision).
---

<style>
/* The hero name is this page's visible title; keep the layout's header for assistive tech only. */
.post-header {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.about-hero-container {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 240px;
  align-items: start;
  gap: 1rem 3rem;
  padding: 2rem 0 1rem;
}

.about-hero-info {
  display: contents;
}

.about-hero-name {
  grid-column: 1;
  font-size: clamp(2.75rem, 8vw, 4.75rem);
  font-weight: 800;
  letter-spacing: -0.035em;
  color: var(--text-main);
  line-height: 1;
  margin: 0;
}

.about-hero-photo-wrap {
  grid-column: 2;
  grid-row: 1 / span 4;
  width: 240px;
  height: 300px;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--surface);
}

.about-hero-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.about-hero-role {
  grid-column: 1;
  font-size: 1.3rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--primary);
  max-width: 34ch;
}

.about-hero-summary {
  grid-column: 1;
  font-size: 1.0625rem;
  color: var(--text-main);
  line-height: 1.65;
  max-width: 62ch;
}

.about-contact-grid {
  grid-column: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  font-size: 1rem;
  color: var(--text-muted);
}

.about-contact-item {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--text-muted);
}

.about-contact-item a {
  color: inherit;
  font-weight: 500;
}

.about-contact-item i {
  color: var(--primary);
}

.about-contact-item a:hover {
  color: var(--primary);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: 1.5rem 0 0;
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  font-size: 1rem;
  font-weight: 600;
  padding: 0.6rem 1.1rem;
  border-radius: var(--radius-sm);
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s var(--ease-out);
  background: var(--tag-bg);
  color: var(--text-main);
}

.hero-btn:hover {
  background: var(--primary-light);
  color: var(--primary-dark);
  text-decoration: none;
}

.hero-btn:active {
  transform: scale(0.97);
}

.hero-btn-primary {
  background: var(--primary);
  color: var(--on-primary);
}

.hero-btn-primary:hover {
  background: var(--primary-dark);
  color: var(--on-primary);
}

html[data-theme='dark'] .hero-btn:hover {
  color: var(--primary);
}

html[data-theme='dark'] .hero-btn-primary:hover {
  background: #7dd3fc;
  color: var(--on-primary);
}

.about-section {
  margin-top: 6rem;
}

.about-section h2 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: var(--text-main);
  margin: 0 0 1.5rem;
}

.research-single-line {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.research-card-compact {
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 1.5rem 1.75rem;
}

.research-card-compact h3 {
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-main);
  margin: 0 0 0.5rem;
  line-height: 1.25;
}

.research-card-compact p {
  font-size: 1rem;
  color: var(--text-main);
  line-height: 1.6;
  margin: 0;
}

.bg-feature-box {
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 1.75rem 2rem;
}

.bg-feature-box ul {
  padding-left: 1.2rem;
  margin-bottom: 0;
}

.bg-feature-box li {
  margin-bottom: 0.85rem;
  font-size: 1rem;
  color: var(--text-main);
  line-height: 1.65;
  max-width: 70ch;
}

.bg-feature-box li:last-child {
  margin-bottom: 0;
}

.bg-feature-box strong {
  font-weight: 700;
}

@media (max-width: 760px) {
  .about-hero-container {
    grid-template-columns: minmax(0, 1fr);
  }
  .about-hero-photo-wrap {
    grid-column: 1;
    grid-row: 1;
    width: 140px;
    height: 160px;
  }
  .about-hero-name,
  .about-hero-role,
  .about-hero-summary,
  .about-contact-grid {
    grid-column: 1;
  }
  .research-single-line {
    grid-template-columns: minmax(0, 1fr);
  }
  .about-section {
    margin-top: 4rem;
  }
  .bg-feature-box {
    padding: 1.25rem;
  }
}
</style>

<!-- Hero: the name leads, the portrait answers it on the far side -->
<div class="about-hero-container">
  <div class="about-hero-info">
    <h1 class="about-hero-name">Yousef Akbari</h1>
    <div class="about-hero-role rise" style="--i: 1">Prospective M.Sc. Candidate in Computer Science (MLOps and Systems for Computer Vision)</div>
    <div class="about-hero-summary rise" style="--i: 2">
      Computer Engineering graduate (Artificial Intelligence major) and DevOps Engineer &amp; Product Manager with 2.5+ years hands-on experience in containerized deployment (Docker), enterprise virtualization (VMware ESXi), storage resilience (TrueNAS ZFS), and automated operational pipelines. Following Systems &amp; DevOps work at Khademan Emam Zaman, currently deploying containerized face detection, face recognition and license plate recognition services on GPU servers at Bina Ofogh Nazer (Titek, Oct 2026 – Present). Preparing for M.Sc. graduate research positions (Fall 2027).
    </div>
    <div class="about-contact-grid rise" style="--i: 3">
      <span class="about-contact-item"><i class="fa-solid fa-location-dot"></i> Mashhad, Iran</span>
      <span class="about-contact-item"><a href="mailto:usfakbari@gmail.com"><i class="fa-solid fa-envelope"></i> usfakbari@gmail.com</a></span>
      <span class="about-contact-item"><a href="https://github.com/USFAkbari" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> GitHub</a></span>
      <span class="about-contact-item"><a href="https://linkedin.com/in/yousefakbari" target="_blank" rel="noopener"><i class="fa-brands fa-linkedin"></i> LinkedIn</a></span>
    </div>
  </div>
  <div class="about-hero-photo-wrap rise" style="--i: 2">
    <img src="/assets/img/prof_pic.jpg" alt="Portrait of Yousef Akbari" class="about-hero-photo" width="240" height="300">
  </div>
</div>

<!-- Quick Navigation Action Buttons -->
<div class="hero-actions rise" style="--i: 4">
  <a href="/cv/" class="hero-btn hero-btn-primary"><i class="fa-solid fa-address-card"></i> View full academic CV</a>
  <a href="/transcripts/" class="hero-btn"><i class="fa-solid fa-graduation-cap"></i> Transcripts &amp; GPA</a>
  <a href="/assets/pdf/Yousef_Akbari_Academic_CV.pdf" target="_blank" class="hero-btn"><i class="fa-solid fa-file-pdf"></i> Download PDF</a>
  <a href="/projects/" class="hero-btn"><i class="fa-solid fa-diagram-project"></i> Featured projects</a>
  <a href="mailto:usfakbari@gmail.com" class="hero-btn"><i class="fa-solid fa-paper-plane"></i> Contact</a>
</div>

<!-- Research interests -->
<section class="about-section" aria-labelledby="research-interests">
  <h2 id="research-interests" class="reveal">Research interests</h2>
  <div class="research-single-line">
    <div class="research-card-compact reveal">
      <h3>MLOps &amp; Systems for CV</h3>
      <p>Deployment, GPU inference serving, monitoring, and CI/CD for production vision models such as face and license plate recognition.</p>
    </div>
    <div class="research-card-compact reveal">
      <h3>Cloud-Native &amp; Reliable Systems</h3>
      <p>Containerized, high-availability infrastructure, fault tolerance, and observability for multi-service workloads.</p>
    </div>
  </div>
</section>

<!-- Academic & technical highlights -->
<section class="about-section" aria-labelledby="highlights">
  <h2 id="highlights" class="reveal">Academic &amp; technical highlights</h2>
  <div class="bg-feature-box reveal">
    <ul>
      <li>
        <strong>Education:</strong> Bachelor of Engineering in Computer Engineering (Artificial Intelligence), <em>Azad University, North Tehran Branch</em> (Sep 2016 – Sep 2022).
      </li>
      <li>
        <strong>Core Academic Coursework:</strong> Artificial Intelligence, Computer Vision, Image Processing, Data Structures &amp; Algorithms, Software Engineering, Database Systems, Computer Networks, Operating Systems, Discrete Mathematics, Probability &amp; Statistics.
      </li>
      <li>
        <strong>Systems Engineering in Production:</strong>
        <ul>
          <li><em>Bina Ofogh Nazer (Titek):</em> Deploy containerized face detection, face recognition and license plate recognition services on GPU servers for an intelligent video surveillance product (Oct 2026 – Present).</li>
          <li><em>Khademan Emam Zaman (shamim313.com):</em> Administered multi-node VMware ESXi hosting ~10 production VMs serving <strong>100,000+ registered users</strong>, automated TrueNAS ZFS snapshots, and containerized 5+ production services.</li>
          <li><em>Part Software Group:</em> Managed infrastructure operations for <strong>200+ virtual machines</strong> across 4 lifecycle environments.</li>
        </ul>
      </li>
      <li>
        <strong>Military Service:</strong> Mandatory national service (Jan 2023 – Apr 2024).
      </li>
      <li>
        <strong>Language Proficiency:</strong> Persian (Native), English (IELTS Academic in preparation, test planned for early 2027).
      </li>
    </ul>
  </div>
</section>
