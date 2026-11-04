---
layout: page
title: Featured Projects
permalink: /projects/
description: Engineering platforms, cloud architectures, data automation pipelines, and AI research projects.
nav: true
nav_order: 2
---

<style>
.projects-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 2rem 0 4rem;
}

.project-card-item {
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 2rem 2.25rem;
  transition: background-color 0.2s ease;
}

.project-card-item:hover {
  background: var(--tag-bg);
}

.project-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin-bottom: 1rem;
}

.project-card-title {
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.2;
  color: var(--text-main);
  margin: 0;
  max-width: 28ch;
}

.project-card-title a {
  color: var(--text-main);
  text-decoration: none;
  transition: color 0.15s ease;
}

.project-card-title a:hover {
  color: var(--primary);
  text-decoration: underline;
}

.project-badge {
  font-size: 0.9375rem;
  font-weight: 600;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-sm);
  background: var(--primary-light);
  color: var(--primary-dark);
  white-space: nowrap;
}

html[data-theme='dark'] .project-badge {
  color: var(--primary);
}

.project-card-body {
  font-size: 1.0625rem;
  color: var(--text-main);
  line-height: 1.65;
  margin-bottom: 1.25rem;
}

.project-card-body ul {
  padding-left: 1.2rem;
  margin: 0;
  max-width: 72ch;
}

.project-card-body li {
  margin-bottom: 0.5rem;
}

.project-card-body strong {
  font-weight: 700;
}

.project-tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.p-tag {
  font-size: 0.9375rem;
  font-weight: 500;
  padding: 0.2rem 0.65rem;
  background: var(--tag-bg);
  color: var(--tag-text);
  border-radius: var(--radius-sm);
}

.project-card-item:hover .p-tag {
  background: var(--bg);
}

.p-tag-accent {
  background: var(--primary-light);
  color: var(--primary-dark);
}

.project-card-item:hover .p-tag-accent {
  background: var(--primary-light);
}

html[data-theme='dark'] .p-tag-accent {
  color: var(--primary);
}

@media (max-width: 640px) {
  .project-card-item {
    padding: 1.5rem 1.25rem;
  }
}
</style>

<div class="projects-container">

  <!-- Project 1: Work-State -->
  <article class="project-card-item">
    <div class="project-card-header reveal">
      <h2 class="project-card-title">
        <a href="https://github.com/USFAkbari/Work-State" target="_blank" rel="noopener">Work-State Enterprise Engine</a>
      </h2>
      <span class="project-badge">Full-Stack & Systems</span>
    </div>
    <div class="project-card-body reveal">
      <ul>
        <li><strong>Core Purpose:</strong> Enterprise workflow, unit telemetry, and status orchestration engine built for high-reliability production environments.</li>
        <li><strong>Backend & Architecture:</strong> Modular async FastAPI backend, PostgreSQL with connection pooling & Alembic migrations, JWT session isolation, and bcrypt security.</li>
        <li><strong>Frontend & DevOps:</strong> React 18 SPA with real-time optimistic state mutations, containerized with multi-stage Docker builds and automated Pytest test suites.</li>
      </ul>
    </div>
    <div class="project-tech-tags reveal">
      <span class="p-tag p-tag-accent">FastAPI</span>
      <span class="p-tag p-tag-accent">Python 3.11</span>
      <span class="p-tag">React 18</span>
      <span class="p-tag">PostgreSQL</span>
      <span class="p-tag">Docker</span>
      <span class="p-tag">Alembic</span>
      <span class="p-tag">Pytest</span>
    </div>
  </article>

  <!-- Project 2: Planets Detection -->
  <article class="project-card-item">
    <div class="project-card-header reveal">
      <h2 class="project-card-title">
        <a href="https://github.com/USFAkbari" target="_blank" rel="noopener">Automated Detection & Classification of Solar System Planets</a>
      </h2>
      <span class="project-badge">Applied AI & Computer Vision</span>
    </div>
    <div class="project-card-body reveal">
      <ul>
        <li><strong>Core Purpose:</strong> Computer vision and machine learning pipeline for detecting and classifying solar system planets in NASA and ESA astronomical imagery.</li>
        <li><strong>Image Processing:</strong> Multi-stage filtering (Gaussian, median), contrast optimization (CLAHE), Canny edge detection, and OpenCV contour segmentation.</li>
        <li><strong>Feature Extraction & ML:</strong> Extracted shape moments, GLCM texture metrics, and color histograms; evaluated SVM and KNN multi-class classifiers for identification.</li>
      </ul>
    </div>
    <div class="project-tech-tags reveal">
      <span class="p-tag p-tag-accent">Python</span>
      <span class="p-tag p-tag-accent">OpenCV</span>
      <span class="p-tag">scikit-learn</span>
      <span class="p-tag">NumPy</span>
      <span class="p-tag">Matplotlib</span>
      <span class="p-tag">Computer Vision</span>
    </div>
  </article>

  <!-- Project 3: Attendance Dashboard -->
  <article class="project-card-item">
    <div class="project-card-header reveal">
      <h2 class="project-card-title">
        <a href="https://github.com/USFAkbari/Attendance_Ddashboard" target="_blank" rel="noopener">HR Biometric Attendance & Evaluation Pipeline</a>
      </h2>
      <span class="project-badge">Data Engineering & Automation</span>
    </div>
    <div class="project-card-body reveal">
      <ul>
        <li><strong>Core Purpose:</strong> Production telemetry extraction system interfacing with ZKTeco hardware terminals via TCP/UDP socket protocols.</li>
        <li><strong>ETL & Data Processing:</strong> Pandas pipeline consolidating biometric attendance logs and Persian Word reports (.docx) into structured, audit-ready data.</li>
        <li><strong>KPI Analytics:</strong> Dynamic reporting engine tracking staff shift adherence, anomaly detection, and department SLA metrics.</li>
      </ul>
    </div>
    <div class="project-tech-tags reveal">
      <span class="p-tag p-tag-accent">Python</span>
      <span class="p-tag">FastAPI</span>
      <span class="p-tag">Pandas</span>
      <span class="p-tag">pyzk</span>
      <span class="p-tag">openpyxl</span>
      <span class="p-tag">React</span>
    </div>
  </article>

  <!-- Project 4: Enterprise DevOps & Cloud Infrastructure -->
  <article class="project-card-item">
    <div class="project-card-header reveal">
      <h2 class="project-card-title">
        <a href="https://github.com/USFAkbari" target="_blank" rel="noopener">Enterprise DevOps & Cloud Infrastructure Operations</a>
      </h2>
      <span class="project-badge">Cloud-Native & Systems</span>
    </div>
    <div class="project-card-body reveal">
      <ul>
        <li><strong>High-Availability Cluster Operations:</strong> Maintained multi-node VMware ESXi production environments hosting ~10 production VMs serving over <strong>100,000 registered users</strong>.</li>
        <li><strong>Containerization & Automation:</strong> Containerized 5+ production services using Docker Compose, automated backup pipelines via Bash and TrueNAS ZFS snapshots.</li>
        <li><strong>Telephony & Storage:</strong> Zero-downtime FreePBX VoIP communications and TrueNAS ZFS storage arrays (1–10 TB) with automated snapshots.</li>
      </ul>
    </div>
    <div class="project-tech-tags reveal">
      <span class="p-tag p-tag-accent">VMware ESXi</span>
      <span class="p-tag p-tag-accent">Docker</span>
      <span class="p-tag">TrueNAS ZFS</span>
      <span class="p-tag">FreePBX</span>
      <span class="p-tag">Bash</span>
      <span class="p-tag">Ubuntu Server</span>
    </div>
  </article>

  <!-- Project 5: LVM Disk Extender & DevOps Utilities -->
  <article class="project-card-item">
    <div class="project-card-header reveal">
      <h2 class="project-card-title">
        <a href="https://github.com/USFAkbari/LVM_Disk_Extender" target="_blank" rel="noopener">LVM Disk Extender & Open-Source DevOps Utilities</a>
      </h2>
      <span class="project-badge">Linux Operations</span>
    </div>
    <div class="project-card-body reveal">
      <ul>
        <li><strong>Core Purpose:</strong> Automated operational utility for dynamically inspecting, extending, and resizing Logical Volume Management (LVM) partitions in production Linux systems.</li>
        <li><strong>DevOps Toolkit:</strong> Part of an open-source suite including automated Mattermost Team Edition deployment, Docker environment bootstrap scripts, and proxy health checkers.</li>
      </ul>
    </div>
    <div class="project-tech-tags reveal">
      <span class="p-tag p-tag-accent">Bash</span>
      <span class="p-tag">Linux LVM</span>
      <span class="p-tag">Docker</span>
      <span class="p-tag">SysAdmin</span>
      <span class="p-tag">Shell Automation</span>
    </div>
  </article>

</div>
