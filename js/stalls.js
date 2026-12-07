(function () {
  const stalls = [
    {
      id: "education",
      number: "01",
      kicker: "CHAPTER 01 / EDUCATION",
      title: "My academic journey",
      position: 105,
      content: `
        <p class="panel-intro">My path from secondary school to studying mathematics at ADA University.</p>
        <ol class="academic-timeline" aria-label="Academic journey">
          <li class="academic-timeline__step">
            <span class="academic-timeline__node" aria-hidden="true">01</span>
            <span class="academic-timeline__label">Secondary School No. 9</span>
            <span class="academic-timeline__detail">Baku, Azerbaijan</span>
          </li>
          <li class="academic-timeline__step academic-timeline__step--score">
            <span class="academic-timeline__node" aria-hidden="true">02</span>
            <span class="academic-timeline__label">SEC examination</span>
            <span class="academic-timeline__detail">State Examination Center</span>
            <span class="academic-timeline__score" data-score-target="650.7" aria-hidden="true">0</span>
            <span class="visually-hidden">650.7 points</span>
            <span class="academic-timeline__detail">Points</span>
          </li>
          <li class="academic-timeline__step">
            <span class="academic-timeline__node" aria-hidden="true">03</span>
            <span class="academic-timeline__label">ADA University</span>
            <span class="academic-timeline__detail">Admitted to study Mathematics</span>
          </li>
          <li class="academic-timeline__step">
            <span class="academic-timeline__node" aria-hidden="true">04</span>
            <span class="academic-timeline__label">Mathematics</span>
            <span class="academic-timeline__detail">A science I’m happy to study deeply and truly understand</span>
          </li>
        </ol>
        <h3>Why mathematics</h3>
        <p>I’m happy that I got the chance to study mathematics deeply and truly understand it as a science.</p>
      `
    },
    {
      id: "skills",
      number: "02",
      kicker: "CHAPTER 02 / SKILLS",
      title: "How I think & connect",
      position: 375,
      content: `
        <p class="panel-intro">Select a skill to see how it shows up in my university life.</p>
        <div class="skill-explorer">
          <button class="skill-tile" type="button" data-skill-toggle="critical" aria-expanded="false" aria-controls="skill-detail-critical">
            <span class="skill-tile__number">01</span>
            <span class="skill-tile__icon" aria-hidden="true">∴</span>
            <span class="skill-tile__name">Critical thinking</span>
            <span class="skill-tile__prompt">EXPLORE +</span>
          </button>
          <p class="skill-detail" id="skill-detail-critical" data-skill-detail="critical" hidden>I think critically and analyze problems carefully before jumping to conclusions.</p>

          <button class="skill-tile" type="button" data-skill-toggle="communication" aria-expanded="false" aria-controls="skill-detail-communication">
            <span class="skill-tile__number">02</span>
            <span class="skill-tile__icon" aria-hidden="true">↗</span>
            <span class="skill-tile__name">Communication</span>
            <span class="skill-tile__prompt">EXPLORE +</span>
          </button>
          <p class="skill-detail" id="skill-detail-communication" data-skill-detail="communication" hidden>My communication skills have helped me build friendships at university.</p>

          <button class="skill-tile" type="button" data-skill-toggle="community" aria-expanded="false" aria-controls="skill-detail-community">
            <span class="skill-tile__number">03</span>
            <span class="skill-tile__icon" aria-hidden="true">◎</span>
            <span class="skill-tile__name">Campus connections</span>
            <span class="skill-tile__prompt">EXPLORE +</span>
          </button>
          <p class="skill-detail" id="skill-detail-community" data-skill-detail="community" hidden>Taking part in social events, including game sessions at the start of the semester, helped me find the friends I have today.</p>
        </div>
      `
    },
    {
      id: "languages",
      number: "03",
      kicker: "CHAPTER 03 / LANGUAGES",
      title: "Languages I speak",
      position: 645,
      content: `
        <p class="panel-intro">Spoken languages and programming experience, shown separately.</p>
        <section class="spoken-languages" aria-labelledby="spoken-languages-title">
          <h3 id="spoken-languages-title">Spoken Languages</h3>
          <p class="language-legend">Illustrative bars only — not examination scores or exact percentages.</p>
          <div class="language-list">
            <div class="language-card">
              <span class="language-flag" aria-hidden="true">
                <svg viewBox="0 0 36 24"><path fill="#00a3dd" d="M0 0h36v8H0z"/><path fill="#ed2939" d="M0 8h36v8H0z"/><path fill="#3f9c35" d="M0 16h36v8H0z"/><path fill="#fff" d="M17 9a4 4 0 1 0 0 6 3.2 3.2 0 1 1 0-6m4 0 1 2.2 2.4.2-1.8 1.5.6 2.3-2.2-1.2-2 1.2.5-2.3-1.8-1.5 2.4-.2z"/></svg>
              </span>
              <span class="language-card__copy"><strong>Azerbaijani</strong><span>Fluent</span></span>
              <span class="language-bar" aria-hidden="true"><span style="--language-fill: 100%"></span></span>
            </div>
            <div class="language-card">
              <span class="language-flag" aria-hidden="true">
                <svg viewBox="0 0 36 24"><path fill="#fff" d="M0 0h36v8H0z"/><path fill="#2451a4" d="M0 8h36v8H0z"/><path fill="#d52b1e" d="M0 16h36v8H0z"/></svg>
              </span>
              <span class="language-card__copy"><strong>Russian</strong><span>Fluent</span></span>
              <span class="language-bar" aria-hidden="true"><span style="--language-fill: 100%"></span></span>
            </div>
            <div class="language-card">
              <span class="language-flag" aria-hidden="true">
                <svg viewBox="0 0 36 24"><path fill="#21468b" d="M0 0h36v24H0z"/><path stroke="#fff" stroke-width="6" d="m0 0 36 24M36 0 0 24"/><path stroke="#c8102e" stroke-width="2.5" d="m0 0 36 24M36 0 0 24"/><path stroke="#fff" stroke-width="9" d="M18 0v24M0 12h36"/><path stroke="#c8102e" stroke-width="4" d="M18 0v24M0 12h36"/></svg>
              </span>
              <span class="language-card__copy"><strong>English</strong><span>Upper-intermediate</span></span>
              <span class="language-bar language-bar--english" aria-hidden="true"><span style="--language-fill: 68%"></span></span>
            </div>
          </div>
        </section>
        <section class="programming-languages" aria-labelledby="programming-languages-title">
          <h3 id="programming-languages-title">Programming Languages</h3>
          <div class="programming-list">
            <div class="programming-card">
              <span class="programming-card__icon" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 3 28 9.5v13L16 29 4 22.5v-13Z"/><path d="m12 12-4 4 4 4m8-8 4 4-4 4m-2-10-4 12"/></svg></span>
              <span><strong>Python</strong><small>Experience</small></span>
            </div>
            <div class="programming-card">
              <span class="programming-card__icon programming-card__icon--js" aria-hidden="true">JS</span>
              <span><strong>JavaScript</strong><small>Experience</small></span>
            </div>
          </div>
        </section>
      `
    },
    {
      id: "hobbies",
      number: "04",
      kicker: "CHAPTER 04 / HOBBIES",
      title: "What I enjoy",
      position: 915,
      content: `
        <p class="panel-intro">Choose an object to hear about what I enjoy outside class.</p>
        <div class="hobby-explorer">
          <section class="hobby-object" data-hobby-section="music">
            <button class="hobby-object__button" type="button" data-hobby-toggle="music" aria-expanded="false" aria-controls="hobby-description-music">
              <span class="hobby-object__number">01 / MUSIC</span>
              <svg class="hobby-art hobby-art--music" viewBox="0 0 180 104" role="img" aria-label="Illustration of a vinyl record and headphones">
                <path class="hobby-headphones" d="M34 60V47a24 24 0 0 1 48 0v13m-48-2h10v22H37a7 7 0 0 1-7-7v-8a7 7 0 0 1 7-7Zm38 0h10v22h-3a7 7 0 0 1-7-7v-8a7 7 0 0 1 7-7Z"/>
                <circle class="vinyl-record" cx="125" cy="55" r="37"/>
                <circle class="vinyl-record__groove" cx="125" cy="55" r="27"/>
                <circle class="vinyl-record__groove" cx="125" cy="55" r="20"/>
                <circle class="vinyl-record__label" cx="125" cy="55" r="10"/>
                <circle class="vinyl-record__hole" cx="125" cy="55" r="2"/>
              </svg>
              <span class="hobby-object__title">Music &amp; shows <span aria-hidden="true">↗</span></span>
              <span class="hobby-object__hint" data-hobby-hint>TAP TO REVEAL</span>
            </button>
            <div class="show-tickets" aria-label="Music-related shows I enjoy">
              <span class="show-ticket"><svg viewBox="0 0 24 20" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M6 3v3m5-3v3m5-3v3m-10 8h12"/></svg>All Together Now</span>
              <span class="show-ticket"><svg viewBox="0 0 24 20" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M6 3v3m5-3v3m5-3v3m-10 8h12"/></svg>The Voice</span>
            </div>
            <p class="hobby-description" id="hobby-description-music" data-hobby-description="music" hidden>I like listening to modern music and watching music-related shows like <em>All Together Now</em> and <em>The Voice</em>.</p>
          </section>

          <section class="hobby-object" data-hobby-section="tennis">
            <button class="hobby-object__button" type="button" data-hobby-toggle="tennis" aria-expanded="false" aria-controls="hobby-description-tennis">
              <span class="hobby-object__number">02 / TENNIS</span>
              <svg class="hobby-art hobby-art--tennis" viewBox="0 0 180 104" role="img" aria-label="Illustration of a tennis racket, bouncing ball, and court">
                <rect class="tennis-court" x="83" y="22" width="83" height="66" rx="3"/>
                <path class="tennis-court__lines" d="M124 22v66M83 55h83M95 22v66m58-66v66"/>
                <ellipse class="tennis-racket" cx="44" cy="45" rx="18" ry="27" transform="rotate(32 44 45)"/>
                <path class="tennis-racket__strings" d="m30 30 28 30M29 40l23 24m-15-37L27 51m24-22L37 63m-8 5 31-45m-26 52 37-45"/>
                <path class="tennis-racket__handle" d="m55 66 12 20"/>
                <circle class="tennis-ball" cx="70" cy="29" r="8"/>
                <path class="tennis-ball__seam" d="M67 22c8 5 8 11 2 15"/>
              </svg>
              <span class="hobby-object__title">Tennis <span aria-hidden="true">↗</span></span>
              <span class="hobby-object__hint" data-hobby-hint>TAP TO REVEAL</span>
            </button>
            <p class="hobby-description" id="hobby-description-tennis" data-hobby-description="tennis" hidden>I play tennis in my free time, mostly in the summer. Getting out on the court helps me relax after busy days and improves my concentration.</p>
          </section>
        </div>
      `
    },
    {
      id: "future",
      number: "05",
      kicker: "CHAPTER 05 / WHAT'S NEXT?",
      title: "The road ahead",
      position: 1185,
      content: `
        <p class="panel-intro">Four destinations I want to work toward, one step at a time.</p>
        <div class="goals-roadmap" role="group" aria-label="Four connected future goals">
          <svg class="goals-roadmap__route" viewBox="0 0 300 180" preserveAspectRatio="none" aria-hidden="true"><path d="M75 45H225Q255 45 255 75V105Q255 135 225 135H75"/></svg>
          <button class="goal-stop goal-stop--one" type="button" data-goal-stop aria-pressed="false">
            <span class="goal-stop__marker">01</span><span class="goal-stop__icon" aria-hidden="true">∑</span>
            <span class="goal-stop__title">Mathematical knowledge</span>
            <span class="goal-stop__details">Become a professional mathematician and develop a deeper understanding of mathematics.</span>
          </button>
          <button class="goal-stop goal-stop--two" type="button" data-goal-stop aria-pressed="false">
            <span class="goal-stop__marker">02</span><span class="goal-stop__icon" aria-hidden="true">&lt;/&gt;</span>
            <span class="goal-stop__title">Programming development</span>
            <span class="goal-stop__details">Strengthen my programming skills and continue learning programming and algorithms.</span>
          </button>
          <button class="goal-stop goal-stop--three" type="button" data-goal-stop aria-pressed="false">
            <span class="goal-stop__marker">03</span><span class="goal-stop__icon" aria-hidden="true">↗</span>
            <span class="goal-stop__title">Real-world applications</span>
            <span class="goal-stop__details">Combine mathematics and programming to solve practical problems.</span>
          </button>
          <button class="goal-stop goal-stop--four" type="button" data-goal-stop aria-pressed="false">
            <span class="goal-stop__marker">04</span><span class="goal-stop__icon" aria-hidden="true">⌁</span>
            <span class="goal-stop__title">Sports &amp; physical development</span>
            <span class="goal-stop__details">Continue developing in sports, stay physically active, and maintain a balanced lifestyle.</span>
          </button>
        </div>
        <h3>Find me on GitHub</h3>
        <p><a href="https://github.com/Elman26" target="_blank" rel="noreferrer">github.com/Elman26 ↗</a></p>
      `
    }
  ];

  window.CampusAdventure = window.CampusAdventure || {};
  window.CampusAdventure.stalls = stalls;
})();
