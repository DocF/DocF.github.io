<section aria-labelledby="about-title">
  <h2 id="about-title">About</h2>
  <div class="bio">
    <p>I am a Research Assistant at <a href="https://www.nbu.edu.cn/">Ningbo University</a>. I received my Ph.D. from <a href="{{ site.affiliation_link }}">Tsinghua University</a>.</p>
    <p>I study how to detect objects reliably in aerial and satellite imagery. My work combines multispectral and cross-modal data fusion with lightweight models that can run on board imaging satellites.</p>
  </div>
</section>

<section id="research-interests" aria-labelledby="research-title">
  <h2 id="research-title">Research Interests</h2>
  <ul class="interests">
    <li>
      <h3>Object Detection</h3>
      <p>Detecting objects in complex aerial and satellite imagery.</p>
    </li>
    <li>
      <h3>Multispectral Fusion</h3>
      <p>Combining visible and infrared data at the feature and decision levels.</p>
    </li>
    <li>
      <h3>Onboard Intelligence</h3>
      <p>Compressing and distilling models for satellites with limited computing power.</p>
    </li>
    <li>
      <h3>Vision-Language Models</h3>
      <p>Using vision-language models for reasoning and multispectral object detection.</p>
    </li>
  </ul>
</section>

<section id="news" aria-labelledby="news-title">
  <div class="section-heading">
    <h2 id="news-title">News</h2>
    <button type="button" class="news-toggle" aria-controls="updates" aria-expanded="false" hidden>
      <span>Show all</span>{% include icon.html name="chevron-down" %}
    </button>
  </div>
  {% assign survey = site.data.publications.main | where: "id", "on-orbit-survey" | first %}
  {% assign hashing = site.data.publications.main | where: "id", "optical-sar-hashing" | first %}
  {% assign yolofusion = site.data.publications.main | where: "id", "yolofusion" | first %}
  <ul id="updates" class="timeline">
    <li><time datetime="2026-07">[2026.07]</time><p>🔥🔥 Google Scholar citations exceeded <strong class="highlight">1,000</strong>.</p></li>
    <li><time datetime="2026-04">[2026.04]</time><p>🎉🎉 Our survey paper <a href="{{ survey.pdf | escape }}"><em>{{ survey.title | escape }}</em></a> was accepted by <em>Space: Science &amp; Technology</em>.</p></li>
    <li><time datetime="2026-01">[2026.01]</time><p>🎉🎉 Our paper <a href="{{ hashing.pdf | escape }}"><em>{{ hashing.title | escape }}</em></a> was published in <em>IEEE J-STARS</em>.</p></li>
    <li><time datetime="2025-12">[2025.12]</time><p>🏆️🏆️ <a href="{{ yolofusion.pdf | escape }}">YOLOFusion</a> became an <strong class="highlight">ESI Highly Cited Paper</strong>.</p></li>
    <li><time datetime="2025-07">[2025.07]</time><p>🔥🔥 Google Scholar citations reached 500.</p></li>
    <li><time datetime="2024-06">[2024.06]</time><p>🔥🔥🔥 Awarded the Excellent PhD Graduate of the SAE at Tsinghua University.</p></li>
  </ul>
</section>

{% include publications.md %}

<section id="honors" aria-labelledby="honors-title">
  <h2 id="honors-title">Honors &amp; Awards</h2>
  <ul class="timeline">
    <li>
      <time datetime="2026-12-26">[2026.12]</time>
      <p><strong class="highlight">Outstanding Young Editorial Board Member</strong>, <em>Artificial Intelligence Security</em> (<span lang="zh-Hans">《智能安全》</span>).</p>
    </li>
    <li>
      <time datetime="2025-12">[2025.12]</time>
      <p><strong class="highlight">ESI Highly Cited Paper</strong> for <a href="{{ yolofusion.pdf | escape }}">YOLOFusion</a> (<em>{{ yolofusion.conference_short }}</em>, {{ yolofusion.year }}).</p>
    </li>
  </ul>
</section>

{% include services.md %}

<section id="contact" aria-labelledby="contact-title">
  <h2 id="contact-title">Contact</h2>
  <a href="mailto:{{ site.email }}">{{ site.email }}{% include icon.html name="arrow-up-right" %}</a>
</section>
