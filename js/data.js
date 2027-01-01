/* ============================================================================
   Dr. M. Omar Reels — PROJECT DATA
   ----------------------------------------------------------------------------
   THIS IS THE ONLY FILE YOU EDIT DAILY.

   To update the site:
     1. Change a `status`, record a verdict, add a version, or add a `link`
     2. Move or delete episode numbers in `todos` so each person's card is right
     3. Change `lastUpdated` to today
     4. Commit + push. Cloudflare rebuilds in ~30 seconds.

   Every number on the dashboard is COUNTED FROM THIS FILE.
   Never hand-edit a total anywhere else — there is nowhere else to edit it.

   STATUS (the episode as a whole) must be exactly one of:
     "not-started"  hasn't started
     "in-review"    sent for review, waiting on Hajar
     "revisions"    working on revisions
     "approved"     signed off  ->  row shows "READY TO PUBLISH"
     "published"    live        ->  row shows "PUBLISHED"

   VERSIONS — each episode carries a list of cuts, oldest first.
     { v: 1, reviews: { Hajar: "approved" } }

     `v` is a number, rendered as V0 / V1 / V2 …
     Each reviewer's verdict must be exactly one of:
       "pending"    hasn't looked at this cut yet
       "approved"   signed this cut off
       "revisions"  asked for changes on this cut

     To send a new cut for review, APPEND a version — never overwrite the old
     one. The history is the point.

     Episodes that haven't started have `versions: []` — nothing was cut yet.

   The `link` sits on the EPISODE, not the version: every version of an episode
   shares the same review link.

   HORIZONTAL — every episode is also delivered as a horizontal (16:9) cut.
   The Vertical / Horizontal tabs at the top of the dashboard switch between
   them. The fields above (`link`, `status`, `versions`) are the VERTICAL reel.
   The horizontal cut gets its own block on the same episode, with its own
   link, status and versions, reviewed separately:

     { n: 1, title: "…", link: …, status: "published", versions: [ … ],
       horizontal: { link: "https://f.io/…", status: "in-review",
                     versions: [ { v: 1, reviews: { Hajar: "pending" } } ] } },

   Leave `horizontal` off an episode until its horizontal cut exists — it then
   shows as "Hasn't started" on the Horizontal tab. The same status, verdict
   and version rules apply to it as to the vertical reel.
   ========================================================================== */

const PROJECT = {

  /* Shown at the top of the dashboard. Change this every time you push. */
  lastUpdated: "2027-01-01",

  /* Order here = order the verdicts are listed on every version row. */
  reviewers: ["Hajar"],

  /* --------------------------------------------------------------------------
     TO-DO  —  one card per person, shown side by side at the top of the page.

     Each entry in `eps` becomes a clickable button on that person's card. The
     button's link, Arabic title and status dot are looked up from the `series`
     data below — you never repeat them here, so a card can never disagree with
     the episode tables. An episode with no `link` yet renders as a dashed,
     non-clickable chip.

       person   the name on the card
       role     the small grey line under it
       tone     card colour: lavender | mint | rose | peach | butter | sky
                (these are CSS classes — see `.todo--*` in css/style.css)
       note     OPTIONAL pinned message at the top of that person's card:
                  { text: "...", series: 1, eps: [6, 7] }
                One chip is added after the sentence per episode in `eps`, in
                that order, each looked up like any other chip — so links and
                statuses stay correct on their own. Only `text` is hand-written
                — if you name a version in it ("V3"), you are the one keeping
                that in step. Delete the whole `note` when the message no
                longer applies. Its episodes count toward "N to do", so do NOT
                also list them under `tasks`.
       tasks    one group per line of work:
                  label   what to do, e.g. "Review" / "Revisions" / "Remake"
                  series  the series NUMBER (1, 2, 3), not its id
                  eps     the episode numbers, as numbers

     To hand a task over, move the number from one person's `eps` to another's.
     To clear a finished task, delete the number. The "N to do" count on each
     card is counted from this list — there is no total to keep in sync.
     ------------------------------------------------------------------------ */
  todos: [
    {
      person: "Hajar",
      role: "Reviewer",
      tone: "lavender",
      note: {
        text: "Hello Hajar — important: kindly check Ep 9 V1 in Series 1 for approval first:",
        series: 1,
        eps: [9]
      },
      tasks: [
        { label: "Review", series: 1, eps: [8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26] },
        { label: "Review", series: 2, eps: [8, 9, 10, 11, 12, 13, 14] },
        { label: "Review", series: 3, eps: [1, 2, 3, 4, 5, 6, 7, 8, 9] }
      ]
    },
    {
      person: "Abdo",
      role: "Video editor",
      tone: "rose",
      tasks: [
        { label: "Remake", series: 1, eps: [10, 11, 12, 13, 14] }
      ]
    },
    {
      person: "Alaa",
      role: "Video editor",
      tone: "butter",
      tasks: []
    }
  ],

  /* --------------------------------------------------------------------------
     SERIES
     ------------------------------------------------------------------------ */
  series: [

    /* ======================= SERIES 1 — REFRACTIVE ======================== */
    {
      id: "refractive",
      number: 1,
      name: "Refractive",
      nameAr: "أسرار تصحيح الإبصار",
      tagline: "Laser Vision Secrets",
      accent: "#8F5714",      // copper, dark enough for 11px text on white (AA)
      accentSoft: "#FEDBBF",  // peach wash — the series head, minis and cards
                              // (copper on it is 4.6:1, measured)
      total: 26,
      episodes: [
        { n: 1, title: "مش كل عمليات تصحيح النظر بالليزر واحد", link: null, status: "published",
          versions: [ { v: 1, reviews: { Hajar: "approved" } } ],
          horizontal: { link: "https://f.io/UbW8gxDb", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } },
                                    { v: 6, reviews: { Hajar: "pending" } },
                                    { v: 7, reviews: { Hajar: "pending" } },
                                    { v: 9, reviews: { Hajar: "pending" } },
                                    { v: 10, reviews: { Hajar: "pending" } },
                                    { v: 11, reviews: { Hajar: "pending" } },
                                    { v: 12, reviews: { Hajar: "pending" } },
                                    { v: 13, reviews: { Hajar: "pending" } } ] } },
        { n: 2, title: "إزاي تاخد أفضل رؤية من عملية الليزر؟", link: null, status: "published",
          versions: [ { v: 1, reviews: { Hajar: "approved" } } ],
          horizontal: { link: "https://f.io/pCnLVoe2", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } },
                                    { v: 6, reviews: { Hajar: "pending" } },
                                    { v: 7, reviews: { Hajar: "pending" } },
                                    { v: 8, reviews: { Hajar: "pending" } },
                                    { v: 9, reviews: { Hajar: "pending" } },
                                    { v: 10, reviews: { Hajar: "pending" } } ] } },
        { n: 3, title: "هل الليزر آمن فعلاً؟ وفيه مخاطرة؟", link: null, status: "published",
          versions: [ { v: 1, reviews: { Hajar: "approved" } } ],
          horizontal: { link: "https://f.io/0Z8oAQZm", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } },
                                    { v: 6, reviews: { Hajar: "pending" } } ,
                                    { v: 7, reviews: { Hajar: "pending" } },
                                    { v: 8, reviews: { Hajar: "pending" } },
                                    { v: 9, reviews: { Hajar: "pending" } } ] } },
        { n: 4, title: "الليزر بيصلح النظر إزاي؟", link: "https://f.io/UXNc-lOb", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "revisions" } },
                      { v: 2, reviews: { Hajar: "approved" } } ],
          horizontal: { link: "https://f.io/rSQNndLl", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ,
                                    { v: 6, reviews: { Hajar: "pending" } },
                                    { v: 7, reviews: { Hajar: "pending" } },
                                    { v: 8, reviews: { Hajar: "pending" } } ] } },
        { n: 5, title: "هل كل مقاسات النظر اللي زي بعضها بيناسبها نفس عملية التصحيح؟", link: "https://f.io/dY_V6g1f", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "revisions" } },
                      { v: 2, reviews: { Hajar: "revisions" } },
                      { v: 3, reviews: { Hajar: "approved" } } ],
          horizontal: { link: "https://f.io/6s_BY8S9", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ,
                                    { v: 6, reviews: { Hajar: "pending" } },
                                    { v: 7, reviews: { Hajar: "pending" } },
                                    { v: 8, reviews: { Hajar: "pending" } } ] } },
        { n: 6, title: "ليه الفيمتو ليزك أفضل من الليزك؟", link: "https://f.io/AjJKfp-U", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "revisions" } },
                      { v: 2, reviews: { Hajar: "pending" } },
                      { v: 3, reviews: { Hajar: "approved" } } ],
          horizontal: { link: "https://f.io/cBRdqDCv", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } },
                                    { v: 6, reviews: { Hajar: "pending" } } ] } },
        { n: 7, title: "فيمتو سمايل… الحقيقة الكاملة", link: "https://f.io/Y3rKi3aJ", status: "published",
          versions: [ { v: 0, reviews: { Hajar: "pending" } },
                      { v: 1, reviews: { Hajar: "pending" } },
                      { v: 2, reviews: { Hajar: "approved" } } ],
          horizontal: { link: "https://f.io/AVIG94Lm", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } },
                                    { v: 6, reviews: { Hajar: "pending" } },
                                    { v: 7, reviews: { Hajar: "pending" } },
                                    { v: 8, reviews: { Hajar: "pending" } },
                                    { v: 9, reviews: { Hajar: "pending" } },
                                    { v: 10, reviews: { Hajar: "pending" } },
                                    { v: 11, reviews: { Hajar: "pending" } },
                                    { v: 12, reviews: { Hajar: "pending" } },
                                    { v: 13, reviews: { Hajar: "pending" } } ] } },
        { n: 8, title: "فيمتو سمايل برو… مش تطوير، دي ثورة", link: "https://f.io/cVeSSjU7", status: "published",
          versions: [ { v: 0, reviews: { Hajar: "pending" } },
                      { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/IK4uzi6G", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 9,  title: "تصحيح النظر بالليزر من غير ما نلمس العين | Trans PRK", link: "https://f.io/j4gBKN-I", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/YHGqq66d", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 10, title: "PRK vs LASIK… الحقيقة اللي محدش بيقولها", link: "https://f.io/Es98Ggut", status: "published",
          versions: [ { v: 0, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/1GSKJXgu", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } },
                                    { v: 6, reviews: { Hajar: "pending" } } ] } },
        { n: 11, title: "أعمل فيمتو سمايل ولا فيمتو ليزك؟ الفرق الحقيقي", link: "https://f.io/JL1xSn5z", status: "published",
          versions: [ { v: 0, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/0Dnvq5QU", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 12, title: "الأمان في عمليات الليزر… مين أأمن عملية؟", link: "https://f.io/hsMS_b-v", status: "published",
          versions: [ { v: 0, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/aAHNHMPn", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 13, title: "كفاءة الرؤية بعد الليزك… السر في الـ Laser Profile", link: "https://f.io/WgFOUjwA", status: "published",
          versions: [ { v: 0, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/r0EkIRQV", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 14, title: "الليزر التفصيلي ببصمة العين | Customized vs Standard", link: "https://f.io/z5WofLTh", status: "published",
          versions: [ { v: 0, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/ssyI-Kyj", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 15, title: "هل كل أجهزة الليزر زي بعض؟ ولا الفرق كبير", link: "https://f.io/zz_UkFQ5", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/KBVfocDe", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 16, title: "هل كل أجهزة الفيمتوليزر زي بعض؟ وليه بنسمع أسعار متفاوتة؟", link: "https://f.io/FSxhnmnX", status: "published",
          versions: [ { v: 0, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/mjeAkMNO", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 17, title: "هل كل الناس ينفع تعمل ليزر؟", link: "https://f.io/YwAdO_dg", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/UzzkPYmr", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 18, title: "لو بتفكر تعمل ليزر… اوعى تعمل الأخطاء دي", link: "https://f.io/37ZZqy-9", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/o5Ei4VCp", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } } ] } },
        { n: 19, title: "هل نتيجة عمليات الليزر لتصحيح النظر مضمونة؟", link: "https://f.io/XQWOcjxX", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/e6A7-0cb", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 20, title: "مضاعفات عمليات الليزر… الحقيقة بدون تهويل", link: "https://f.io/Xi2hec9F", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/s_oxwxJf", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 21, title: "أهم قرار قبل عملية الليزر لتصحيح النظر… اختيار الدكتور", link: "https://f.io/fNNsCr36", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/VX8pJLpy", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 22, title: "سعر عملية الليزك وتكلفة الفيمتو ليزك في مصر", link: "https://f.io/MSrhumvB", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/KD2vnL9h", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 23, title: "سوبر ليزك؟ HD ليزك؟ ألترا ليزك… الحقيقة ورا الأسماء", link: "https://f.io/b08rtGJq", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/_rGUCyu3", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        { n: 24, title: "ليه ناس كتير بتسافر مصر تعمل ليزر لتصحيح النظر؟", link: "https://f.io/JSnFBUjY", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/-9igMQIP", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        /* Ep 25 is Ep 24 again, delivered in English. A Latin title renders LTR. */
        { n: 25, title: "Why do so many people travel to Egypt for laser vision correction?", link: "https://f.io/ixv65yYL", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/6eZ11Fj9", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } },
        /* Ep 26 closes the series — a recap, not in scripts/Refractive.txt. */
        { n: 26, title: "عملية تصحيح الإبصار قرار", link: "https://f.io/a-WcseLS", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/MjFyJhER", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } },
                                    { v: 5, reviews: { Hajar: "pending" } } ] } }
      ]
    },

    /* ========================== SERIES 2 — IOL ============================ */
    {
      id: "iol",
      number: 2,
      name: "IOL",
      nameAr: "سلسلة عدسات العين",
      tagline: "Inside the Eye",
      accent: "#0F48B5",      // brand blue — confirmed. Editor guide §5.3 / §15
      accentSoft: "#CCE3FF",  // sky wash — the series head, minis and cards
                              // (brand blue on it is 6.1:1, measured)
      total: 14,
      episodes: [
        { n: 1, title: "إيه هي العدسات اللي بنزرعها داخل العين؟", link: null, status: "published",
          versions: [ { v: 1, reviews: { Hajar: "approved" } } ],
          horizontal: { link: "https://f.io/PNE-Jgkt", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 2, title: "أنواع العدسات داخل العين", link: "https://f.io/GbNr3Avf", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "approved" } } ],
          horizontal: { link: "https://f.io/shduXBsS", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 3, title: "العدسة العادية ولا العدسة المتقدمة؟ القرار مش بسيط", link: "https://f.io/aDKDL6JU", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "approved" } } ],
          horizontal: { link: "https://f.io/nqOYbvsV", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 4, title: "العدسة الترايفوكال أم العدسة ممتدة المجال؟ الحقيقة العلمية وراء الاختيار", link: "https://f.io/Ggs9JQoa", status: "published",
          versions: [
            { v: 1, reviews: { Hajar: "revisions" } },
            { v: 2, reviews: { Hajar: "revisions" } },
            { v: 3, reviews: { Hajar: "revisions" } },
            { v: 4, reviews: { Hajar: "approved" } },
            { v: 5, reviews: { Hajar: "approved" } }
          ],
          horizontal: { link: "https://f.io/NcQWHGjq", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 5, title: "هل في عدسة أفضل فعلاً؟", link: "https://f.io/6uztHD0q", status: "published",
          versions: [
            { v: 1, reviews: { Hajar: "revisions" } },
            { v: 2, reviews: { Hajar: "revisions" } },
            { v: 3, reviews: { Hajar: "approved" } }
          ],
          horizontal: { link: "https://f.io/IHQeskNx", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 6, title: "إزاي تختار العدسة المناسبة ليك؟", link: "https://f.io/itPJNpsP", status: "published",
          versions: [
            { v: 1, reviews: { Hajar: "revisions" } },
            { v: 2, reviews: { Hajar: "revisions" } },
            { v: 3, reviews: { Hajar: "revisions" } },
            { v: 4, reviews: { Hajar: "approved" } }
          ],
          horizontal: { link: "https://f.io/l7TZS6sN", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 7, title: "إزاي تستغنى عن النظارة بزراعة العدسات؟", link: "https://f.io/5K457md6", status: "published",
          versions: [
            { v: 1, reviews: { Hajar: "revisions" } },
            { v: 2, reviews: { Hajar: "pending" } }
          ],
          horizontal: { link: "https://f.io/8NSJJFWR", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 8, title: "أشهر الأخطاء عند اختيار عدسات العين", link: "https://f.io/L72d8z1g", status: "published",
          versions: [
            { v: 1, reviews: { Hajar: "revisions" } },
            { v: 2, reviews: { Hajar: "pending" } }
          ],
          horizontal: { link: "https://f.io/kMmgJpfW", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 9, title: "هل العدسة الأمريكية هي الأفضل فعلاً؟", link: "https://f.io/wmc9i0Wu", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "revisions" } } ],
          horizontal: { link: "https://f.io/109KRZ8x", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 10, title: "هل ينفع أزرع عدسة من غير ما أشيل عدسة العين؟ (ICL)", link: "https://f.io/6P44-nPo", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "revisions" } } ],
          horizontal: { link: "https://f.io/yHE2TIhb", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 11, title: "هل ينفع نعمل زراعة عدسات مع الليزر؟ (Bioptics)", link: "https://f.io/edLllE2E", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "revisions" } } ],
          horizontal: { link: "https://f.io/f1_xu1vE", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 12, title: "في زراعة العدسات… كل التفاصيل بتفرق", link: "https://f.io/MQLMKoph", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "revisions" } } ],
          horizontal: { link: "https://f.io/x6rfRyWa", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 13, title: "بعد زراعة العدسات… هل ممكن النظر يضعف تاني؟", link: "https://f.io/7GstIi8Y", status: "published",
          versions: [ { v: 1, reviews: { Hajar: "revisions" } } ],
          horizontal: { link: "https://f.io/l6u6sL6M", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 14, title: "الخلاصة… إزاي تختار صح؟", link: "https://f.io/TDPy1csj", status: "revisions",
          versions: [ { v: 1, reviews: { Hajar: "revisions" } } ],
          horizontal: { link: "https://f.io/Ag1mCiO5", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } }
      ]
    },

    /* ===================== SERIES 3 — VISION STORIES ====================== */
    {
      id: "vision-stories",
      number: 3,
      name: "Vision Stories",
      nameAr: "حكاوي بنشوفها بعين د. محمد عمر يوسف",
      tagline: "Vision Stories",
      /* ⚠ TBD — placeholder identity colour. Series 3 has no reference asset yet.
         Change these two lines when the series look is decided. */
      accent: "#55555A",
      accentSoft: "#EFEFF1",
      accentTBD: true,
      total: 9,
      episodes: [
        { n: 1, title: "قرار بسيط… خلّى عملية سهلة تتحول لزراعة قرنية", link: "https://f.io/lCWVh7Ak", status: "in-review",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/kqLzI6Uv", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 2, title: "لما الإعلان يسبق الخبرة… المريض هو اللي يدفع الثمن", link: "https://f.io/RI9oQb1H", status: "in-review",
          versions: [ { v: 0, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/V7-egKP1", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 3, title: "أخطر قرار… إزاي تختار أفضل دكتور عيون من الإنترنت؟", link: "https://f.io/XEayUxfn", status: "in-review",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/QKyng1gv", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 4, title: "ليه سعر الفيمتوليزك بيختلف؟ الإجابة مش اللي في بالك", link: "https://f.io/0X3TzpmU", status: "in-review",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/9-FGpalI", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 5, title: "أهم 5 أسئلة قبل عملية الفيمتوليزك… الفرق بين نتيجة ممتازة ونتيجة عادية", link: "https://f.io/E4Xa__zm", status: "in-review",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/RJSOFcVn", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 6, title: "ICL مش نوع واحد… الفرق اللي محدش بيقوله لك", link: "https://f.io/7NSHjPMs", status: "in-review",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/is76TiDS", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 7, title: "إيه أفضل عدسة ترايفوكال؟ الإجابة اللي ناس كتير مش عايزة تسمعها", link: "https://f.io/OqibGeMP", status: "in-review",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/P7-O5j6i", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 8, title: "الفرق بين العدسات ثلاثية البؤر (Trifocal) والعدسات ممتدة المجال (EDOF)… ومين فيهم أفضل؟", link: "https://f.io/I2VvAc2i", status: "in-review",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/XYmwLunj", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } },
        { n: 9, title: "سعر عدسة EDOF كام؟ قبل ما تسأل لازم تفهم الفرق ده", link: "https://f.io/e2XHuPSq", status: "in-review",
          versions: [ { v: 1, reviews: { Hajar: "pending" } } ],
          horizontal: { link: "https://f.io/JDto8AP2", status: "in-review",
                        versions: [ { v: 1, reviews: { Hajar: "pending" } },
                                    { v: 2, reviews: { Hajar: "pending" } },
                                    { v: 3, reviews: { Hajar: "pending" } },
                                    { v: 4, reviews: { Hajar: "pending" } } ] } }
      ]
    }
  ]
};

/* --------------------------------------------------------------------------
   Status metadata. Order here = order of the segments in every progress bar,
   left (done) to right (not done). You should not need to touch this.
   ------------------------------------------------------------------------ */
const STATUS_META = {
  "published":   { label: "Published",            short: "Published",   cleared: true  },
  "approved":    { label: "Ready to publish",     short: "Approved",    cleared: true  },
  "revisions":   { label: "Working on revisions", short: "Revisions",   cleared: false },
  "in-review":   { label: "In review",            short: "In review",   cleared: false },
  "not-started": { label: "Hasn't started",       short: "Not started", cleared: false }
};

/* Bar segment order, most-complete first. */
const STATUS_ORDER = ["published", "approved", "revisions", "in-review", "not-started"];

/* Per-reviewer verdict on a single version. */
const VERDICT_META = {
  "approved":  { label: "approved" },
  "revisions": { label: "requested revisions" },
  "pending":   { label: "pending" }
};
