---
layout: page
title: Transcripts
permalink: /transcripts/
description: Academic transcripts, GPA conversions (WES, OMSAS, UBC/SFU), and coursework breakdown of Yousef Akbari (B.Sc. Computer Engineering - AI).
nav: true
nav_order: 4
---

{%- assign courses = site.data.transcripts.courses -%}
{%- assign total_credits = 0.0 -%}
{%- assign ai_count = 0 -%}
{%- for c in courses %}
{%- assign total_credits = total_credits | plus: c.credits -%}
{%- if c.cat contains 'ai' %}{% assign ai_count = ai_count | plus: 1 %}{% endif -%}
{%- endfor -%}

<style>
.transcript-container {
    max-width: 900px;
    margin: 1rem auto 4rem;
    line-height: 1.6;
    color: var(--text-main);
}

/* Header */
.transcript-header {
    margin-bottom: 2.5rem;
}

.header-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 1.25rem;
}

.name-title h2 {
    font-size: clamp(1.6rem, 4vw, 2.25rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    color: var(--text-main);
    line-height: 1.15;
    margin-bottom: 0.5rem;
}

.target-role {
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--primary);
    margin-bottom: 0.5rem;
}

.academic-subtext {
    font-size: 1rem;
    color: var(--text-muted);
    max-width: 62ch;
}

.header-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.btn-action {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    min-height: 44px;
    font-size: 1rem;
    font-weight: 600;
    padding: 0.5rem 1rem;
    border: 0;
    border-radius: var(--radius-sm);
    cursor: pointer;
    text-decoration: none;
    transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s var(--ease-out);
    background: var(--tag-bg);
    color: var(--text-main);
}

.btn-action:hover {
    background: var(--primary-light);
    color: var(--primary-dark);
    text-decoration: none;
}

.btn-action:active {
    transform: scale(0.97);
}

.btn-action-primary {
    background: var(--primary);
    color: var(--on-primary);
}

.btn-action-primary:hover {
    background: var(--primary-dark);
    color: var(--on-primary);
}

html[data-theme='dark'] .btn-action:hover {
    color: var(--primary);
}

html[data-theme='dark'] .btn-action-primary:hover {
    background: #7dd3fc;
    color: var(--on-primary);
}

/* GPA figures: the last-two-years GPA leads, the conversions follow */
.kpi-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem;
    margin-bottom: 4rem;
}

.kpi-card {
    background: var(--surface);
    border-radius: var(--radius-md);
    padding: 1.25rem 1.5rem;
}

.kpi-card.highlight {
    grid-column: 1 / -1;
    background: var(--primary-light);
    padding: 1.75rem 2rem;
}

.kpi-label {
    font-size: 1rem;
    font-weight: 500;
    color: var(--text-muted);
    margin: 0.35rem 0 0;
}

.kpi-card:nth-child(2) { --i: 1; }
.kpi-card:nth-child(3) { --i: 2; }
.kpi-card:nth-child(4) { --i: 3; }

.kpi-card.highlight .kpi-label {
    color: var(--primary-dark);
    font-weight: 600;
}

.kpi-value {
    font-size: 2.5rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    color: var(--text-main);
    line-height: 1.1;
}

.kpi-card.highlight .kpi-value {
    font-size: clamp(3.5rem, 10vw, 6rem);
    letter-spacing: -0.04em;
    line-height: 1;
    color: var(--primary-dark);
}

.kpi-unit {
    font-size: 1.125rem;
    font-weight: 500;
    letter-spacing: 0;
    color: var(--text-muted);
}

.kpi-card.highlight .kpi-unit {
    font-size: 1.5rem;
    color: var(--primary-dark);
}

.kpi-sub {
    font-size: 1rem;
    color: var(--text-muted);
    margin-top: 0.5rem;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem;
}

.kpi-card.highlight .kpi-sub {
    color: var(--primary-dark);
}

.badge-surge {
    display: inline-flex;
    align-items: center;
    font-size: 0.9375rem;
    font-weight: 700;
    color: #047857;
    background: rgba(16, 185, 129, 0.16);
    padding: 0.1rem 0.5rem;
    border-radius: 4px;
}

html[data-theme='dark'] .badge-surge {
    color: #6ee7b7;
}

html[data-theme='dark'] .kpi-card.highlight {
    background: var(--primary-light);
}

html[data-theme='dark'] .kpi-card.highlight .kpi-label,
html[data-theme='dark'] .kpi-card.highlight .kpi-value,
html[data-theme='dark'] .kpi-card.highlight .kpi-unit,
html[data-theme='dark'] .kpi-card.highlight .kpi-sub {
    color: var(--primary);
}

/* Section styling */
.t-section {
    margin-bottom: 5rem;
}

.t-section:last-child {
    margin-bottom: 0;
}

.section-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 0.35rem 1.5rem;
    margin-bottom: 1.5rem;
}

.section-title {
    font-size: clamp(1.5rem, 3.5vw, 2rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.15;
    color: var(--text-main);
    margin: 0;
}

.section-note {
    font-size: 1rem;
    color: var(--text-muted);
}

/* Tables: real tabular data keeps its row lines */
.table-responsive {
    width: 100%;
    overflow-x: auto;
    border-radius: var(--radius-md);
    background: var(--surface);
    margin-bottom: 1rem;
}

.transcript-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 1rem;
    text-align: left;
}

.transcript-table th {
    background: var(--tag-bg);
    color: var(--text-main);
    font-weight: 700;
    padding: 0.75rem 1rem;
    border-bottom: 1px solid var(--border-hover);
    vertical-align: bottom;
}

.transcript-table td {
    padding: 0.7rem 1rem;
    border-bottom: 1px solid var(--border);
    color: var(--text-main);
}

.transcript-table tr:last-child td {
    border-bottom: none;
}

.transcript-table tr:hover td {
    background: var(--tag-bg);
}

.transcript-table .good {
    color: #047857;
}

.transcript-table .key {
    color: var(--primary);
}

html[data-theme='dark'] .transcript-table .good {
    color: #6ee7b7;
}

.course-title-cell {
    font-weight: 600;
    color: var(--text-main);
}

.grade-pill {
    font-weight: 700;
    font-size: 0.9375rem;
    padding: 0.15rem 0.55rem;
    border-radius: 4px;
    display: inline-block;
    white-space: nowrap;
}

.grade-excellent {
    background: rgba(16, 185, 129, 0.16);
    color: #047857;
}

.grade-verygood {
    background: rgba(2, 132, 199, 0.14);
    color: var(--primary-dark);
}

.grade-good {
    background: rgba(245, 158, 11, 0.18);
    color: #b45309;
}

.grade-pass {
    background: rgba(100, 116, 139, 0.16);
    color: var(--text-muted);
}

html[data-theme='dark'] .grade-excellent {
    color: #6ee7b7;
}

html[data-theme='dark'] .grade-verygood {
    color: var(--primary);
}

html[data-theme='dark'] .grade-good {
    color: #fbbf24;
}

/* Download cards */
.download-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 0.75rem;
    margin-top: 1rem;
}

.download-card {
    background: var(--surface);
    border-radius: var(--radius-md);
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.25rem;
}

.download-card-title {
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--text-main);
    margin: 0 0 0.4rem;
}

.download-card-desc {
    font-size: 1rem;
    color: var(--text-main);
    margin: 0;
    line-height: 1.55;
}

.download-btn-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.btn-dl {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-height: 40px;
    font-size: 0.9375rem;
    font-weight: 600;
    padding: 0.4rem 0.85rem;
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--tag-bg);
    color: var(--text-main);
    cursor: pointer;
    text-decoration: none;
    transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s var(--ease-out);
}

.btn-dl:hover {
    background: var(--primary-light);
    color: var(--primary-dark);
    text-decoration: none;
}

.btn-dl:active {
    transform: scale(0.97);
}

.btn-dl-pdf {
    background: var(--primary);
    color: var(--on-primary);
}

.btn-dl-pdf:hover {
    background: var(--primary-dark);
    color: var(--on-primary);
}

html[data-theme='dark'] .btn-dl:hover {
    color: var(--primary);
}

html[data-theme='dark'] .btn-dl-pdf:hover {
    background: #7dd3fc;
    color: var(--on-primary);
}

/* Filter / search bar */
.filter-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-bottom: 1rem;
    align-items: center;
    justify-content: space-between;
}

.filter-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
}

.filter-btn {
    min-height: 40px;
    font-size: 0.9375rem;
    font-weight: 600;
    padding: 0.3rem 0.8rem;
    border: 0;
    border-radius: var(--radius-sm);
    background: var(--tag-bg);
    color: var(--text-main);
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;
}

.filter-btn:hover {
    background: var(--primary-light);
    color: var(--primary-dark);
}

.filter-btn.active {
    background: var(--primary);
    color: var(--on-primary);
}

html[data-theme='dark'] .filter-btn:hover {
    color: var(--primary);
}

.search-input {
    min-height: 40px;
    font-size: 1rem;
    padding: 0.35rem 0.75rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-hover);
    background: var(--surface);
    color: var(--text-main);
    min-width: 220px;
}

.search-input:focus {
    border-color: var(--primary);
    outline: 2px solid var(--primary);
    outline-offset: 1px;
}

/* PDF viewer */
.pdf-preview-box {
    display: none;
    margin-top: 1.25rem;
    border-radius: var(--radius-md);
    overflow: hidden;
    background: var(--surface);
}

.pdf-preview-box.active {
    display: block;
}

.pdf-preview-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem 1rem;
    background: var(--tag-bg);
}

.pdf-preview-title {
    font-size: 1rem;
    font-weight: 700;
    color: var(--text-main);
}

.pdf-frame {
    width: 100%;
    height: 520px;
    border: none;
}

/* Notes */
.notes-card {
    background: var(--surface);
    padding: 1.5rem 1.75rem;
    border-radius: var(--radius-md);
    font-size: 1rem;
    color: var(--text-main);
    line-height: 1.6;
}

.notes-card ul {
    margin: 0.6rem 0 0;
    padding-left: 1.2rem;
    max-width: 72ch;
}

.notes-card li {
    margin-bottom: 0.5rem;
}

@media (max-width: 640px) {
    .kpi-grid {
        grid-template-columns: 1fr 1fr;
    }
    .kpi-card.highlight {
        padding: 1.25rem;
    }
    .kpi-value {
        font-size: 2rem;
    }
    .transcript-table th,
    .transcript-table td {
        padding: 0.6rem 0.7rem;
    }
    .pdf-frame {
        height: 380px;
    }
}
</style>

<div class="transcript-container">

    <!-- Header -->
    <header class="transcript-header">
        <div class="header-top">
            <div class="name-title rise">
                <h2>Academic Transcripts & GPA Breakdown</h2>
                <div class="target-role">B.Sc. in Computer Engineering &bull; Artificial Intelligence Specialization</div>
                <div class="academic-subtext">
                    <strong>Institution:</strong> Islamic Azad University, North Tehran Branch (IAUNTB) &bull;
                    <strong>Status:</strong> 144 Completed Credits &bull; Unofficial Academic Evaluation
                </div>
            </div>
            <div class="header-actions rise" style="--i: 1">
                <a class="btn-action btn-action-primary" href="{{ '/assets/pdf/Yousef_Akbari_Last_2_Years_Transcript.pdf' | relative_url }}" target="_blank">
                    <i class="fa-solid fa-file-pdf"></i> Last 2 Years PDF
                </a>
                <button class="btn-action" onclick="togglePdfViewer('last2')">
                    <i class="fa-solid fa-eye"></i> Preview
                </button>
                <button class="btn-action" onclick="window.print()">
                    <i class="fa-solid fa-print"></i> Print
                </button>
            </div>
        </div>
    </header>

    <!-- Executive KPI Summary Cards -->
    <div class="kpi-grid">
        <div class="kpi-card highlight rise">
            <div class="kpi-value">16.54<span class="kpi-unit">/20</span></div>
            <div class="kpi-label">Last 2 Years GPA (20-pt)</div>
            <div class="kpi-sub">
                <span class="badge-surge">82.72%</span> First Class Equiv.
            </div>
        </div>

        <div class="kpi-card rise">
            <div class="kpi-value">3.36<span class="kpi-unit">/4.0</span></div>
            <div class="kpi-label">WES Canada Scale</div>
            <div class="kpi-sub">
                <span class="badge-surge">+0.62</span> vs Cumulative (2.74)
            </div>
        </div>

        <div class="kpi-card rise">
            <div class="kpi-value">3.61<span class="kpi-unit">/4.0</span></div>
            <div class="kpi-label">OMSAS Ontario Scale</div>
            <div class="kpi-sub">
                <span class="badge-surge">+0.39</span> vs Cumulative (3.22)
            </div>
        </div>

        <div class="kpi-card rise">
            <div class="kpi-value">3.83<span class="kpi-unit">/4.33</span></div>
            <div class="kpi-label">Western Canada (UBC/SFU)</div>
            <div class="kpi-sub">
                <span class="badge-surge">+0.48</span> vs Cumulative (3.35)
            </div>
        </div>
    </div>

    <!-- Multi-Scale Conversion Matrix -->
    <section class="t-section">
        <div class="section-header">
            <div class="section-title-wrap">
                <h2 class="section-title reveal">Comparative GPA conversion matrix</h2>
            </div>
            <span class="section-note">Admissions Evaluation Baseline</span>
        </div>

        <div class="table-responsive">
            <table class="transcript-table">
                <thead>
                    <tr>
                        <th>Grading Standard / Evaluation Scale</th>
                        <th>Cumulative (144 Credits)</th>
                        <th>Last 2 Years (65 Credits)</th>
                        <th>Academic Standing</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="course-title-cell">Weighted Average (Iranian 20-Point Scale)</td>
                        <td>14.61 / 20.00</td>
                        <td><strong class="key">16.54 / 20.00</strong></td>
                        <td><span class="grade-pill grade-excellent">Distinction</span></td>
                    </tr>
                    <tr>
                        <td class="course-title-cell">Equivalent Percentage</td>
                        <td>73.03%</td>
                        <td><strong class="key">82.72%</strong></td>
                        <td><span class="grade-pill grade-excellent">First Class</span></td>
                    </tr>
                    <tr>
                        <td class="course-title-cell">WES Canada Standard (4.00 Scale)</td>
                        <td>2.74 / 4.00</td>
                        <td><strong class="key">3.36 / 4.00</strong></td>
                        <td><span class="grade-pill grade-verygood">Very Good / B+</span></td>
                    </tr>
                    <tr>
                        <td class="course-title-cell">OMSAS / Ontario Scale (4.00 with Sub-grades)</td>
                        <td>3.22 / 4.00</td>
                        <td><strong class="key">3.61 / 4.00</strong></td>
                        <td><span class="grade-pill grade-excellent">A / Excellent</span></td>
                    </tr>
                    <tr>
                        <td class="course-title-cell">Western Canada Scale (4.33 Scale - UBC / SFU)</td>
                        <td>3.35 / 4.33</td>
                        <td><strong class="key">3.83 / 4.33</strong></td>
                        <td><span class="grade-pill grade-excellent">A / Excellent</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>

    <!-- Semester-by-Semester Progression -->
    <section class="t-section">
        <div class="section-header">
            <div class="section-title-wrap">
                <h2 class="section-title reveal">Last 2 years semester progression</h2>
            </div>
            <span class="section-note">Senior Specialization & Upward Trajectory</span>
        </div>

        <div class="table-responsive">
            <table class="transcript-table">
                <thead>
                    <tr>
                        <th>Semester / Academic Term</th>
                        <th>Credits</th>
                        <th>Iranian Avg (0–20)</th>
                        <th>Percentage</th>
                        <th>Std Canadian (4.0)</th>
                        <th>WES Canada (4.0)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="course-title-cell">First Semester 1399-1400 (Fall 2020)</td>
                        <td>16</td>
                        <td>12.97</td>
                        <td>64.84%</td>
                        <td>2.41</td>
                        <td>2.00</td>
                    </tr>
                    <tr>
                        <td class="course-title-cell">First Semester 1400-1401 (Fall 2021)</td>
                        <td>17</td>
                        <td>14.85</td>
                        <td>74.26%</td>
                        <td>2.99</td>
                        <td>2.94</td>
                    </tr>
                    <tr>
                        <td class="course-title-cell">Second Semester 1400-1401 (Spring 2022)</td>
                        <td>21</td>
                        <td><strong class="good">18.74</strong></td>
                        <td><strong>93.69%</strong></td>
                        <td><strong class="good">3.96</strong></td>
                        <td><strong class="good">4.00</strong></td>
                    </tr>
                    <tr>
                        <td class="course-title-cell">Summer Semester 1400-1401 (Summer 2022)</td>
                        <td>7</td>
                        <td><strong class="good">16.87</strong></td>
                        <td><strong>84.36%</strong></td>
                        <td><strong class="good">3.57</strong></td>
                        <td><strong class="good">3.57</strong></td>
                    </tr>
                    <tr>
                        <td class="course-title-cell">First Semester 1401-1402 (Fall 2022)</td>
                        <td>4</td>
                        <td><strong class="good">17.75</strong></td>
                        <td><strong>88.75%</strong></td>
                        <td><strong class="good">4.00</strong></td>
                        <td><strong class="good">4.00</strong></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>

    <!-- Detailed Coursework Breakdown Table -->
    <section class="t-section">
        <div class="section-header">
            <div class="section-title-wrap">
                <h2 class="section-title reveal">Coursework details (last 2 years / {{ courses.size }} Courses)</h2>
            </div>
            <span class="section-note">{{ total_credits | round }} Completed Credits</span>
        </div>

        <!-- Filter & Search Controls -->
        <div class="filter-bar">
            <div class="filter-buttons">
                <button class="filter-btn active" data-filter="all">All Semesters ({{ courses.size }})</button>
                <button class="filter-btn" data-filter="ai">AI &amp; Core CS ({{ ai_count }})</button>
                {%- for s in site.data.transcripts.semesters %}
                {%- assign n = courses | where: "sem", s.id %}
                <button class="filter-btn" data-filter="{{ s.id }}">{{ s.label }} ({{ n.size }})</button>
                {%- endfor %}
            </div>
            <input type="text" id="courseSearch" class="search-input" aria-label="Search courses by name" placeholder="Search course name...">
        </div>

        <div class="table-responsive">
            <table class="transcript-table" id="courseTable">
                <thead>
                    <tr>
                        <th>Semester</th>
                        <th>Course Title</th>
                        <th>Type</th>
                        <th>Credits</th>
                        <th>Iranian Score (/20)</th>
                        <th>Letter & Equiv.</th>
                    </tr>
                </thead>
                <tbody>
                    {%- for c in courses %}
                    <tr data-sem="{{ c.sem }}" data-cat="{{ c.cat }}">
                        <td>{{ c.term }}</td>
                        <td class="course-title-cell">{{ c.title | escape }}</td>
                        <td>{{ c.type }}</td>
                        <td>{{ c.credits }}</td>
                        <td>{{ c.score }}</td>
                        <td><span class="grade-pill {{ c.pill }}">{{ c.grade }}</span></td>
                    </tr>
                    {%- endfor %}
                </tbody>
            </table>
        </div>
    </section>

    <!-- Download Center & Document Hub -->
    <section class="t-section">
        <div class="section-header">
            <div class="section-title-wrap">
                <h2 class="section-title reveal">Official download center & datasets</h2>
            </div>
            <span class="section-note">PDF, CSV & Excel Formats</span>
        </div>

        <div class="download-grid">
            <!-- Card 1: Last 2 Years -->
            <div class="download-card">
                <div>
                    <div class="download-card-header">
                        <div>
                            <h3 class="download-card-title">Last 2 Years Unofficial Transcript</h3>
                            <p class="download-card-desc">
                                Senior curriculum breakdown (65 credits) covering specialized AI, systems, and engineering courses with GPA calculations.
                            </p>
                        </div>
                    </div>
                </div>
                <div class="download-btn-row">
                    <a class="btn-dl btn-dl-pdf" href="{{ '/assets/pdf/Yousef_Akbari_Last_2_Years_Transcript.pdf' | relative_url }}" target="_blank">
                        <i class="fa-solid fa-file-pdf"></i> PDF
                    </a>
                    <a class="btn-dl" href="{{ '/assets/Transcripts/last_2_years_transcript.csv' | relative_url }}" download>
                        <i class="fa-solid fa-file-csv"></i> CSV
                    </a>
                    <a class="btn-dl" href="{{ '/assets/Transcripts/last_2_years_transcript.xlsx' | relative_url }}" download>
                        <i class="fa-solid fa-file-excel"></i> Excel
                    </a>
                    <button class="btn-dl" onclick="togglePdfViewer('last2')">
                        <i class="fa-solid fa-eye"></i> Preview
                    </button>
                </div>
            </div>

            <!-- Card 2: Full Transcript -->
            <div class="download-card">
                <div>
                    <div class="download-card-header">
                        <div>
                            <h3 class="download-card-title">Full Unofficial Transcript</h3>
                            <p class="download-card-desc">
                                Complete 144-credit academic record spanning all undergraduate coursework, semester averages, and multi-scale conversion data.
                            </p>
                        </div>
                    </div>
                </div>
                <div class="download-btn-row">
                    <a class="btn-dl btn-dl-pdf" href="{{ '/assets/pdf/Yousef_Akbari_Full_Unofficial_Transcript.pdf' | relative_url }}" target="_blank">
                        <i class="fa-solid fa-file-pdf"></i> PDF
                    </a>
                    <a class="btn-dl" href="{{ '/assets/Transcripts/full_transcript.csv' | relative_url }}" download>
                        <i class="fa-solid fa-file-csv"></i> CSV
                    </a>
                    <a class="btn-dl" href="{{ '/assets/Transcripts/full_transcript.xlsx' | relative_url }}" download>
                        <i class="fa-solid fa-file-excel"></i> Excel
                    </a>
                    <button class="btn-dl" onclick="togglePdfViewer('full')">
                        <i class="fa-solid fa-eye"></i> Preview
                    </button>
                </div>
            </div>
        </div>

        <!-- Inline PDF Preview Container -->
        <div id="pdfViewerContainer" class="pdf-preview-box">
            <div class="pdf-preview-header">
                <span id="pdfViewerTitle" class="pdf-preview-title">Document Preview</span>
                <button class="btn-dl" onclick="closePdfViewer()">
                    <i class="fa-solid fa-xmark"></i> Close Preview
                </button>
            </div>
            <iframe id="pdfFrame" class="pdf-frame" src=""></iframe>
        </div>
    </section>

    <!-- Notes & Scale Context for Graduate Committees -->
    <section class="t-section">
        <div class="notes-card">
            <strong>Notes on Grading System & Conversions for Graduate Admissions:</strong>
            <ul>
                <li>The Iranian university grading system utilizes a 0–20 scale where 10.00 is the minimum passing grade for undergraduate courses, and scores above 16.00 indicate superior distinction.</li>
                <li><strong>Senior Year Performance Surge:</strong> Demonstrated substantial upward academic momentum in upper-division coursework, attaining a weighted GPA of <strong>16.54 / 20.00 (82.72%)</strong> in the last 2 years, with top scores in Computer Vision (17.75), Speech & NLP (19.50), Computer Networks (19.00), Internet Engineering (19.75), and Capstone Software Project (20.00).</li>
                <li>GPA conversions follow standard WES Canada (World Education Services) and OMSAS (Ontario Medical & Graduate School Applications) conversion frameworks.</li>
            </ul>
        </div>
    </section>

</div>

<script>
let activeFilter = 'all';

function applyCourseFilters() {
    const query = document.getElementById('courseSearch').value.toLowerCase();
    document.querySelectorAll('#courseTable tbody tr').forEach(row => {
        const inCategory = activeFilter === 'all'
            || (activeFilter === 'ai' ? row.dataset.cat.split(' ').includes('ai') : row.dataset.sem === activeFilter);
        const inSearch = row.querySelector('.course-title-cell').innerText.toLowerCase().includes(query);
        row.style.display = inCategory && inSearch ? '' : 'none';
    });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.filter;
        applyCourseFilters();
    });
});
document.getElementById('courseSearch').addEventListener('input', applyCourseFilters);

function togglePdfViewer(type) {
    const box = document.getElementById('pdfViewerContainer');
    const frame = document.getElementById('pdfFrame');
    const title = document.getElementById('pdfViewerTitle');
    
    let url = '';
    if (type === 'last2') {
        url = "{{ '/assets/pdf/Yousef_Akbari_Last_2_Years_Transcript.pdf' | relative_url }}";
        title.innerText = 'Document Preview: Last 2 Years Unofficial Transcript (PDF)';
    } else {
        url = "{{ '/assets/pdf/Yousef_Akbari_Full_Unofficial_Transcript.pdf' | relative_url }}";
        title.innerText = 'Document Preview: Full Unofficial Academic Transcript (PDF)';
    }

    frame.src = url;
    box.classList.add('active');
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closePdfViewer() {
    const box = document.getElementById('pdfViewerContainer');
    const frame = document.getElementById('pdfFrame');
    frame.src = '';
    box.classList.remove('active');
}
</script>
