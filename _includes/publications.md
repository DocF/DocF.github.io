<section id="publications" aria-labelledby="papers-title">
  <div class="section-heading">
    <h2 id="papers-title">Publications</h2>
    {% assign years = site.data.publications.main | map: "year" | compact | uniq | sort | reverse %}
    {% if years.size > 1 %}
    <label class="year-filter" hidden>
      <select aria-label="Filter publications by year">
        <option value="">All years</option>
        {% for year in years %}<option value="{{ year }}">{{ year }}</option>{% endfor %}
      </select>
      {% include icon.html name="chevron-down" %}
    </label>
    {% endif %}
  </div>
  <ol class="publication-list">
    {% assign papers = site.data.publications.main | group_by: "year" | sort: "name" | reverse %}
    {% for group in papers %}
    {% for link in group.items %}
    <li class="publication-item" data-year="{{ link.year }}">
      <span class="year">{{ link.year }}</span>
      <div>
        <h3>
          {% if link.pdf %}<a href="{{ link.pdf | escape }}" target="_blank" rel="noopener">{{ link.title | escape }}</a>
          {% else %}{{ link.title | escape }}{% endif %}
        </h3>
        <p>{{ link.authors }}</p>
        <p class="venue">{{ link.conference | escape }}</p>
        <div class="paper-links">
          {% if link.pdf %}<a href="{{ link.pdf | escape }}" target="_blank" rel="noopener">Paper{% include icon.html name="arrow-up-right" %}</a>{% endif %}
          {% if link.code %}<a href="{{ link.code }}" target="_blank" rel="noopener">Code{% include icon.html name="arrow-up-right" %}</a>{% endif %}
          {% if link.page %}<a href="{{ link.page }}" target="_blank" rel="noopener">Project Page{% include icon.html name="arrow-up-right" %}</a>{% endif %}
          {% if link.bibtex %}<a href="{{ link.bibtex }}" target="_blank" rel="noopener">BibTeX</a>{% endif %}
          {% if link.cas_zone %}<span class="cas-zone">{{ link.cas_zone | escape }}</span>{% endif %}
          {% if link.notes %}<strong class="highlight">{{ link.notes }}</strong>{% endif %}
          {{ link.others }}
        </div>
      </div>
    </li>
    {% endfor %}
    {% endfor %}
  </ol>
</section>
