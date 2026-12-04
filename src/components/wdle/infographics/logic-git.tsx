import { Box, Txt, Arrow, StepBadge, ScreenIcon, C, Defs, type DiagramProps } from "./parts";

/** Where JS fits: browser reads HTML, applies CSS, runs JS */
export function JsEngineDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 260" className="w-full h-auto" role="img" aria-label="How the browser uses HTML, CSS and JavaScript together">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>The three languages of every website — one house analogy</Txt>
      <Box x={120} y={44} w={520} h={150} fill={C.slateSoft} stroke={C.border} rx={14} />
      <Txt x={380} y={68} size={12} weight={700} fill={C.slate}>THE BROWSER builds the page in 3 layers</Txt>

      <Box x={150} y={84} w={140} h={84} fill={C.white} stroke={C.electric} rx={10} />
      <Txt x={220} y={112} size={13} weight={700} fill={C.electric}>HTML</Txt>
      <Txt x={220} y={130} size={10.5} fill={C.slate}>the skeleton —</Txt>
      <Txt x={220} y={144} size={10.5} fill={C.slate}>structure</Txt>

      <Box x={310} y={84} w={140} h={84} fill={C.white} stroke={C.cyan} rx={10} />
      <Txt x={380} y={112} size={13} weight={700} fill={C.cyan}>CSS</Txt>
      <Txt x={380} y={130} size={10.5} fill={C.slate}>the skin &amp; clothes —</Txt>
      <Txt x={380} y={144} size={10.5} fill={C.slate}>appearance</Txt>

      <Box x={470} y={84} w={140} h={84} fill={C.white} stroke={C.amber} rx={10} />
      <Txt x={540} y={112} size={13} weight={700} fill={C.amber}>JavaScript</Txt>
      <Txt x={540} y={130} size={10.5} fill={C.slate}>the muscles &amp; brain —</Txt>
      <Txt x={540} y={144} size={10.5} fill={C.slate}>behaviour</Txt>

      <Arrow x1={292} y1={126} x2={306} y2={126} color={C.slate} />
      <Arrow x1={452} y1={126} x2={466} y2={126} color={C.slate} />

      <Box x={120} y={210} w={520} h={34} fill={C.amberSoft} stroke={C.amber} rx={8} />
      <Txt x={380} y={232} size={11.5} fill={C.slate}>JS runs when: the page loads · a user clicks · a timer fires · data arrives</Txt>
    </svg>
  );
}

/** JS data types map */
export function DataTypesDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="JavaScript data types divided into primitives and objects">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>JavaScript data types — what kind of value is it?</Txt>
      <Box x={40} y={44} w={330} h={210} fill={C.electricSoft} stroke={C.electric} rx={12} />
      <Txt x={205} y={70} size={12.5} weight={700} fill={C.electric}>PRIMITIVES (single, simple values)</Txt>
      {[
        ["string", '"Hello DSVV" — text in quotes'],
        ["number", "42, 3.14 — all numbers are floats"],
        ["boolean", "true / false — decisions"],
        ["undefined", "declared but not given a value yet"],
        ["null", "intentionally empty"],
      ].map(([t, d], i) => (
        <g key={t}>
          <Box x={58} y={84 + i * 32} w={294} h={26} fill={C.white} stroke={C.electric} rx={6} />
          <Txt x={76} y={101} size={11} anchor="start" weight={700} fill={C.electric}>{t}</Txt>
          <Txt x={160} y={101} size={10} anchor="start" fill={C.slate}>{d}</Txt>
        </g>
      ))}

      <Box x={400} y={44} w={320} h={210} fill={C.violetSoft} stroke={C.violet} rx={12} />
      <Txt x={560} y={70} size={12.5} weight={700} fill={C.violet}>STRUCTURED (collections)</Txt>
      <Box x={418} y={84} w={284} h={74} fill={C.white} stroke={C.violet} rx={6} />
      <Txt x={436} y={104} size={11} anchor="start" weight={700} fill={C.violet}>Array — ordered list</Txt>
      <Txt x={436} y={122} size={10.5} anchor="start" fill={C.slate}>const marks = [78, 85, 92];</Txt>
      <Txt x={436} y={140} size={10.5} anchor="start" fill={C.slate}>access: marks[0] → 78</Txt>
      <Box x={418} y={168} w={284} h={74} fill={C.white} stroke={C.violet} rx={6} />
      <Txt x={436} y={188} size={11} anchor="start" weight={700} fill={C.violet}>Object — labelled data</Txt>
      <Txt x={436} y={206} size={10.5} anchor="start" fill={C.slate}>const student = {"{"} name: &quot;Asha&quot; {"}"};</Txt>
      <Txt x={436} y={224} size={10.5} anchor="start" fill={C.slate}>access: student.name → &quot;Asha&quot;</Txt>
      <Txt x={380} y={282} size={11} fill={C.slate} italic>typeof 42 → &quot;number&quot; · typeof [1,2] → &quot;object&quot; (arrays are objects!)</Txt>
    </svg>
  );
}

/** == vs === */
export function EqualityDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 220" className="w-full h-auto" role="img" aria-label="Loose equality converts types, strict equality does not; always prefer triple equals">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>== converts types (risky) · === checks type + value (safe)</Txt>
      <Box x={40} y={44} w={330} h={130} fill={C.redSoft} stroke={C.red} rx={12} />
      <Txt x={205} y={70} size={12.5} weight={700} fill={C.red}>LOOSE ==</Txt>
      <Txt x={205} y={94} size={11} anchor="middle" fill={C.slate}>converts before comparing</Txt>
      <Box x={70} y={106} w={270} h={26} fill={C.white} stroke={C.red} rx={6} />
      <Txt x={205} y={123} size={11} weight={600}>&quot;5&quot; == 5 → true ⚠️</Txt>
      <Box x={70} y={140} w={270} h={26} fill={C.white} stroke={C.red} rx={6} />
      <Txt x={205} y={157} size={11} weight={600}>0 == &quot;&quot; → true ⚠️ surprising!</Txt>
      <Box x={400} y={44} w={320} h={130} fill={C.greenSoft} stroke={C.green} rx={12} />
      <Txt x={560} y={70} size={12.5} weight={700} fill={C.green}>STRICT ===  ✅ always use this</Txt>
      <Txt x={560} y={94} size={11} fill={C.slate}>no conversion — type must match too</Txt>
      <Box x={430} y={106} w={260} h={26} fill={C.white} stroke={C.green} rx={6} />
      <Txt x={560} y={123} size={11} weight={600}>&quot;5&quot; === 5 → false (different types)</Txt>
      <Box x={430} y={140} w={260} h={26} fill={C.white} stroke={C.green} rx={6} />
      <Txt x={560} y={157} size={11} weight={600}>5 === 5 → true (same type + value)</Txt>
      <Txt x={380} y={204} size={11} fill={C.slate} italic>Rule for beginners: write === everywhere. Forget == exists.</Txt>
    </svg>
  );
}

/** DOM tree */
export function DomTreeDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 320" className="w-full h-auto" role="img" aria-label="The DOM tree mirrors the HTML structure with document, html, head and body branches">
      <Defs />
      <Txt x={380} y={22} size={13} weight={700}>The browser turns your HTML into a live family tree — the DOM</Txt>
      <Box x={320} y={36} w={120} h={32} fill={C.navy} rx={8} />
      <Txt x={380} y={57} size={12} weight={700} fill={C.white}>document</Txt>
      <Arrow x1={380} y1={70} x2={380} y2={88} color={C.slate} />
      <Box x={320} y={92} w={120} h={32} fill={C.electric} rx={8} />
      <Txt x={380} y={113} size={12} weight={700} fill={C.white}>&lt;html&gt;</Txt>
      <Arrow x1={330} y1={126} x2={230} y2={146} color={C.slate} />
      <Arrow x1={430} y1={126} x2={530} y2={146} color={C.slate} />
      <Box x={140} y={150} w={180} h={32} fill={C.amber} rx={8} />
      <Txt x={230} y={171} size={12} weight={700} fill={C.white}>&lt;head&gt;</Txt>
      <Box x={440} y={150} w={180} h={32} fill={C.cyan} rx={8} />
      <Txt x={530} y={171} size={12} weight={700} fill={C.white}>&lt;body&gt;</Txt>
      <Arrow x1={530} y1={184} x2={420} y2={206} color={C.slate} />
      <Arrow x1={530} y1={184} x2={640} y2={206} color={C.slate} />
      <Box x={310} y={210} w={220} h={32} fill={C.cyanSoft} stroke={C.cyan} />
      <Txt x={420} y={231} size={11.5} weight={600} fill={C.navy}>&lt;h1 id=&quot;title&quot;&gt;</Txt>
      <Box x={580} y={210} w={120} h={32} fill={C.cyanSoft} stroke={C.cyan} />
      <Txt x={640} y={231} size={11.5} weight={600} fill={C.navy}>&lt;p&gt;</Txt>
      <Arrow x1={420} y1={244} x2={380} y2={262} color={C.slate} />
      <Box x={300} y={266} w={160} h={30} fill={C.white} stroke={C.border} />
      <Txt x={380} y={286} size={11} fill={C.slate}>&quot;Hello WDLE&quot; — text node</Txt>
      <Box x={70} y={150} w={0} h={0} fill="none" />
      <g>
        <Txt x={70} y={230} size={11.5} weight={700} anchor="start" fill={C.navy}>JavaScript can:</Txt>
        <Txt x={70} y={252} size={10.5} anchor="start" fill={C.slate}>• find any node</Txt>
        <Txt x={70} y={268} size={10.5} anchor="start" fill={C.slate}>• change its text</Txt>
        <Txt x={70} y={284} size={10.5} anchor="start" fill={C.slate}>• add / remove nodes</Txt>
        <Txt x={70} y={300} size={10.5} anchor="start" fill={C.slate}>• react to events</Txt>
      </g>
      <Txt x={380} y={314} size={10.5} fill={C.slate} italic>Change the DOM and the page updates instantly — no reload.</Txt>
    </svg>
  );
}

/** Event listener flow */
export function EventFlowDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 240" className="w-full h-auto" role="img" aria-label="Four-step event flow: user acts, browser fires event, listener runs your function, page updates">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>Every interaction follows the same 4-step event loop</Txt>
      {[
        { t: "User acts", d: "clicks button,\ntypes, scrolls", c: C.electric },
        { t: "Browser fires event", d: 'a "click" event\nobject is created', c: C.violet },
        { t: "Your listener runs", d: "addEventListener\nexecutes your function", c: C.amber },
        { t: "Page updates", d: "DOM changes,\nuser sees result", c: C.green },
      ].map((s, i) => {
        const x = 30 + i * 182;
        return (
          <g key={s.t}>
            <Box x={x} y={56} w={150} h={110} fill={C.white} stroke={s.c} rx={10} />
            <rect x={x} y={56} width={150} height={8} rx={4} fill={s.c} />
            <StepBadge x={x + 26} y={88} n={i + 1} color={s.c} />
            <Txt x={x + 75} y={116} size={11.5} weight={700}>{s.t}</Txt>
            {s.d.split("\n").map((line, j) => (
              <Txt key={j} x={x + 75} y={136 + j * 14} size={10} fill={C.slate}>{line}</Txt>
            ))}
            {i < 3 && <Arrow x1={x + 152} y1={111} x2={x + 180} y2={111} color={C.slate} width={2.5} />}
          </g>
        );
      })}
      <Box x={140} y={188} w={480} h={38} fill={C.slateSoft} stroke={C.border} rx={8} />
      <Txt x={380} y={206} size={11.5} weight={600} fill={C.navy}>btn.addEventListener(&quot;click&quot;, () =&gt; {"{"} count++; label.textContent = count; {"}"});</Txt>
      <Txt x={380} y={220} size={10} fill={C.slate}>— a complete interactive feature in one line of setup</Txt>
    </svg>
  );
}

/** Form validation flow */
export function FormValidationDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="Client-side validation flow: user submits, browser checks, errors block or data proceeds; server must validate again">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>What happens when a user presses “Submit”?</Txt>
      <Box x={60} y={44} w={170} h={56} fill={C.electricSoft} stroke={C.electric} rx={10} />
      <Txt x={145} y={68} size={11.5} weight={700}>User submits form</Txt>
      <Txt x={145} y={84} size={10.5} fill={C.slate}>email + password</Txt>
      <Arrow x1={232} y1={72} x2={272} y2={72} color={C.slate} width={2.5} />
      <Box x={276} y={44} w={200} h={56} fill={C.amberSoft} stroke={C.amber} rx={10} />
      <Txt x={376} y={68} size={11.5} weight={700}>Browser checks rules</Txt>
      <Txt x={376} y={84} size={10.5} fill={C.slate}>required · type=email · pattern</Txt>
      <Arrow x1={378} y1={102} x2={340} y2={140} color={C.red} width={2.5} />
      <Arrow x1={414} y1={102} x2={470} y2={140} color={C.green} width={2.5} />
      <Box x={200} y={144} w={200} h={62} fill={C.redSoft} stroke={C.red} rx={10} />
      <Txt x={300} y={168} size={11.5} weight={700} fill={C.red}>INVALID → blocked</Txt>
      <Txt x={300} y={186} size={10.5} fill={C.slate}>error shown next to field,</Txt>
      <Txt x={300} y={200} size={10.5} fill={C.slate}>focus moved to mistake</Txt>
      <Box x={440} y={144} w={180} h={62} fill={C.greenSoft} stroke={C.green} rx={10} />
      <Txt x={530} y={168} size={11.5} weight={700} fill={C.green}>VALID → sent</Txt>
      <Txt x={530} y={186} size={10.5} fill={C.slate}>data travels to the</Txt>
      <Txt x={530} y={200} size={10.5} fill={C.slate}>server (or handler)</Txt>
      <Arrow x1={622} y1={175} x2={660} y2={175} color={C.slate} width={2.5} />
      <Box x={664} y={144} w={76} h={62} fill={C.violetSoft} stroke={C.violet} rx={10} />
      <Txt x={702} y={166} size={10.5} weight={700} fill={C.violet}>SERVER</Txt>
      <Txt x={702} y={182} size={9.5} fill={C.slate}>checks</Txt>
      <Txt x={702} y={196} size={9.5} fill={C.slate}>again!</Txt>
      <Box x={60} y={232} w={640} h={48} fill={C.amberSoft} stroke={C.amber} rx={10} />
      <Txt x={380} y={252} size={11.5} weight={700} fill={C.amber}>Client-side validation = user convenience. NEVER security.</Txt>
      <Txt x={380} y={269} size={10.5} fill={C.slate}>Anyone can bypass the browser — the server must re-check every value.</Txt>
    </svg>
  );
}

/** Git three areas */
export function GitAreasDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="Git workflow: working directory, staging area, repository and remote with git commands between them">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>Git&apos;s 3 areas on your computer + 1 on GitHub</Txt>
      <Box x={40} y={70} w={150} h={110} fill={C.slateSoft} stroke={C.slate} rx={10} />
      <Txt x={115} y={98} size={12} weight={700}>Working directory</Txt>
      <Txt x={115} y={118} size={10.5} fill={C.slate}>your real files,</Txt>
      <Txt x={115} y={133} size={10.5} fill={C.slate}>where you edit</Txt>
      <Box x={310} y={70} w={150} h={110} fill={C.amberSoft} stroke={C.amber} rx={10} />
      <Txt x={385} y={98} size={12} weight={700}>Staging area</Txt>
      <Txt x={385} y={118} size={10.5} fill={C.slate}>changes you chose</Txt>
      <Txt x={385} y={133} size={10.5} fill={C.slate}>to include next</Txt>
      <Box x={580} y={70} w={140} h={110} fill={C.greenSoft} stroke={C.green} rx={10} />
      <Txt x={650} y={98} size={12} weight={700}>Local repository</Txt>
      <Txt x={650} y={118} size={10.5} fill={C.slate}>saved history</Txt>
      <Txt x={650} y={133} size={10.5} fill={C.slate}>(commits)</Txt>

      <Arrow x1={192} y1={104} x2={306} y2={104} color={C.electric} width={2.5} />
      <Box x={198} y={90} w={102} h={24} fill={C.white} stroke={C.electric} rx={12} />
      <Txt x={249} y={106} size={10.5} weight={700} fill={C.electric}>git add</Txt>
      <Arrow x1={462} y1={104} x2={576} y2={104} color={C.electric} width={2.5} />
      <Box x={468} y={90} w={102} h={24} fill={C.white} stroke={C.electric} rx={12} />
      <Txt x={519} y={106} size={10.5} weight={700} fill={C.electric}>git commit</Txt>

      <Arrow x1={650} y1={196} x2={650} y2={236} color={C.violet} width={2.5} />
      <Txt x={662} y={220} size={10.5} anchor="start" weight={700} fill={C.violet}>git push</Txt>
      <Box x={560} y={240} w={180} h={44} fill={C.violetSoft} stroke={C.violet} rx={10} />
      <Txt x={650} y={260} size={11.5} weight={700} fill={C.violet}>GitHub (remote)</Txt>
      <Txt x={650} y={276} size={10} fill={C.slate}>backup + collaboration</Txt>

      <Arrow x1={500} y1={262} x2={195} y2={160} color={C.cyan} width={2} dashed />
      <Txt x={310} y={224} size={10.5} weight={700} fill={C.cyan}>git pull / git clone → bring remote work back down</Txt>
      <Txt x={40} y={210} size={10.5} anchor="start" fill={C.slate}>git status = ask</Txt>
      <Txt x={40} y={226} size={10.5} anchor="start" fill={C.slate}>&quot;where are my</Txt>
      <Txt x={40} y={242} size={10.5} anchor="start" fill={C.slate}>changes now?&quot;</Txt>
    </svg>
  );
}

/** Git branches */
export function GitBranchDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 240" className="w-full h-auto" role="img" aria-label="Branches let you develop features separately from the main branch and merge them back">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>A branch = a parallel timeline of your project</Txt>
      <line x1={60} y1={140} x2={700} y2={140} stroke={C.electric} strokeWidth={3} markerEnd="url(#wdle-arrow)" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={140 + i * 160} cy={140} r={10} fill={C.electric} />
      ))}
      <Txt x={120} y={170} size={10.5} fill={C.slate}>commit A</Txt>
      <Txt x={280} y={170} size={10.5} fill={C.slate}>commit B</Txt>
      <Txt x={440} y={170} size={10.5} fill={C.slate}>commit C</Txt>
      <Box x={30} y={128} w={70} h={24} fill={C.electric} rx={12} />
      <Txt x={65} y={144} size={10.5} weight={700} fill={C.white}>main</Txt>
      <path d="M 300 140 Q 360 140 400 84" fill="none" stroke={C.amber} strokeWidth={3} markerEnd="url(#wdle-arrow)" />
      <line x1={400} y1={84} x2={620} y2={84} stroke={C.amber} strokeWidth={3} strokeDasharray="8 5" />
      <circle cx={480} cy={84} r={10} fill={C.amber} />
      <Txt x={480} y={62} size={10.5} fill={C.slate}>feature work here</Txt>
      <Box x={620} y={72} w={86} h={24} fill={C.amber} rx={12} />
      <Txt x={663} y={88} size={10.5} weight={700} fill={C.white}>feature</Txt>
      <path d="M 620 84 Q 690 84 700 130" fill="none" stroke={C.green} strokeWidth={2.5} strokeDasharray="6 4" markerEnd="url(#wdle-arrow)" />
      <Txt x={620} y={122} size={10} weight={700} fill={C.green} anchor="start">merge →</Txt>
      <Box x={60} y={196} w={640} h={32} fill={C.slateSoft} stroke={C.border} rx={8} />
      <Txt x={380} y={216} size={11} fill={C.slate}>Experiment safely on a branch; main stays stable. git switch -c feature-name · git switch main</Txt>
    </svg>
  );
}

/** Deployment pipeline */
export function DeployPipelineDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 280" className="w-full h-auto" role="img" aria-label="Deployment pipeline: code, push to GitHub, platform builds and deploys, users visit the live site">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>From your laptop to a live URL</Txt>
      {[
        { t: "Your code", d: "index.html,\nstyle.css, app.js", c: C.electric, icon: "code" },
        { t: "GitHub", d: "git push — the\ncloud copy of your code", c: C.navySoft, icon: "repo" },
        { t: "Build & Deploy", d: "Vercel / Netlify /\nGitHub Pages publishes", c: C.amber, icon: "gear" },
        { t: "Live website", d: "https://yourname\n.github.io", c: C.green, icon: "globe" },
      ].map((s, i) => {
        const x = 34 + i * 182;
        return (
          <g key={s.t}>
            <Box x={x} y={58} w={150} h={112} fill={C.white} stroke={s.c} rx={10} />
            <rect x={x} y={58} width={150} height={8} rx={4} fill={s.c} />
            {s.icon === "code" && (
              <Txt x={x + 75} y={104} size={15} weight={700} fill={s.c}>{"</>"}</Txt>
            )}
            {s.icon === "repo" && (
              <g>
                <rect x={x + 53} y={86} width={44} height={30} rx={4} fill={C.slateSoft} stroke={C.navySoft} strokeWidth={2} />
                <line x1={x + 60} y1={96} x2={x + 90} y2={96} stroke={C.navySoft} strokeWidth={2} />
                <line x1={x + 60} y1={104} x2={x + 82} y2={104} stroke={C.navySoft} strokeWidth={2} />
              </g>
            )}
            {s.icon === "gear" && (
              <g>
                <circle cx={x + 75} cy={100} r={13} fill="none" stroke={C.amber} strokeWidth={3} />
                <circle cx={x + 75} cy={100} r={4} fill={C.amber} />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                  <line key={a} x1={x + 75 + 16 * Math.cos((a * Math.PI) / 180)} y1={100 + 16 * Math.sin((a * Math.PI) / 180)} x2={x + 75 + 20 * Math.cos((a * Math.PI) / 180)} y2={100 + 20 * Math.sin((a * Math.PI) / 180)} stroke={C.amber} strokeWidth={2.5} />
                ))}
              </g>
            )}
            {s.icon === "globe" && (
              <g>
                <circle cx={x + 75} cy={100} r={16} fill="none" stroke={C.green} strokeWidth={2.5} />
                <ellipse cx={x + 75} cy={100} rx={7} ry={16} fill="none" stroke={C.green} strokeWidth={1.5} />
                <line x1={x + 59} y1={100} x2={x + 91} y2={100} stroke={C.green} strokeWidth={1.5} />
              </g>
            )}
            <Txt x={x + 75} y={134} size={11.5} weight={700}>{s.t}</Txt>
            {s.d.split("\n").map((line, j) => (
              <Txt key={j} x={x + 75} y={150 + j * 13} size={9.5} fill={C.slate}>{line}</Txt>
            ))}
            {i < 3 && <Arrow x1={x + 152} y1={114} x2={x + 180} y2={114} color={C.slate} width={2.5} />}
          </g>
        );
      })}
      <Box x={100} y={196} w={560} h={62} fill={C.slateSoft} stroke={C.border} rx={10} />
      <Txt x={380} y={218} size={11.5} weight={700} fill={C.navy}>The magic: connect once, then every git push auto-updates the live site</Txt>
      <Txt x={380} y={237} size={10.5} fill={C.slate}>Local ≠ live. Your edits stay private until you push; the deployed site only changes after deploy.</Txt>
    </svg>
  );
}

/** React component tree */
export function ReactTreeDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="React apps are trees of reusable components that compose into a page">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>A React page = components composed like building blocks</Txt>
      <Box x={320} y={40} w={120} h={34} fill={C.cyan} rx={8} />
      <Txt x={380} y={62} size={12} weight={700} fill={C.white}>&lt;App /&gt;</Txt>
      <Arrow x1={380} y1={76} x2={380} y2={94} color={C.slate} />
      <Box x={310} y={98} w={140} h={34} fill={C.electric} rx={8} />
      <Txt x={380} y={120} size={12} weight={700} fill={C.white}>&lt;Header /&gt;</Txt>
      <Arrow x1={330} y1={134} x2={240} y2={156} color={C.slate} />
      <Arrow x1={430} y1={134} x2={520} y2={156} color={C.slate} />
      <Box x={150} y={160} w={180} h={34} fill={C.electricSoft} stroke={C.electric} />
      <Txt x={240} y={182} size={11.5} weight={600} fill={C.navy}>&lt;Logo /&gt; + &lt;Nav /&gt;</Txt>
      <Box x={440} y={160} w={160} h={34} fill={C.electricSoft} stroke={C.electric} />
      <Txt x={520} y={182} size={11.5} weight={600} fill={C.navy}>&lt;Hero /&gt;</Txt>
      <Arrow x1={520} y1={196} x2={430} y2={218} color={C.slate} />
      <Arrow x1={520} y1={196} x2={610} y2={218} color={C.slate} />
      <Box x={340} y={222} w={170} h={34} fill={C.violetSoft} stroke={C.violet} />
      <Txt x={425} y={244} size={11.5} weight={600} fill={C.navy}>&lt;ProjectCard /&gt;</Txt>
      <Box x={560} y={222} w={150} h={34} fill={C.violetSoft} stroke={C.violet} />
      <Txt x={635} y={244} size={11.5} weight={600} fill={C.navy}>&lt;ProjectCard /&gt;</Txt>
      <g>
        <Txt x={60} y={170} size={11.5} weight={700} anchor="start" fill={C.navy}>One component,</Txt>
        <Txt x={60} y={188} size={11.5} weight={700} anchor="start" fill={C.navy}>used many times —</Txt>
        <Txt x={60} y={210} size={10.5} anchor="start" fill={C.slate}>ProjectCard is written</Txt>
        <Txt x={60} y={226} size={10.5} anchor="start" fill={C.slate}>once, data arrives</Txt>
        <Txt x={60} y={242} size={10.5} anchor="start" fill={C.slate}>through props.</Txt>
        <Txt x={60} y={266} size={10.5} anchor="start" fill={C.slate}>Change the data,</Txt>
        <Txt x={60} y={282} size={10.5} anchor="start" fill={C.slate}>React updates the UI.</Txt>
      </g>
    </svg>
  );
}

/** Props vs state */
export function PropsStateDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 240" className="w-full h-auto" role="img" aria-label="Props are read-only inputs from parent, state is memory managed inside the component">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>props vs state — the two ways data lives in React</Txt>
      <Box x={40} y={44} w={330} h={150} fill={C.electricSoft} stroke={C.electric} rx={12} />
      <Txt x={205} y={72} size={13} weight={700} fill={C.electric}>PROPS 📦 (properties)</Txt>
      <Txt x={205} y={94} size={11} fill={C.slate}>Inputs passed FROM a parent</Txt>
      <Txt x={205} y={110} size={11} fill={C.slate}>&lt;ProjectCard title=&quot;Portfolio&quot; /&gt;</Txt>
      <Box x={70} y={126} w={270} h={26} fill={C.white} stroke={C.electric} rx={6} />
      <Txt x={205} y={143} size={11} weight={600}>read-only — child cannot edit them</Txt>
      <Txt x={205} y={176} size={10.5} fill={C.slate}>Like a gift you receive: use it, don&apos;t rewrap it.</Txt>
      <Box x={400} y={44} w={320} h={150} fill={C.violetSoft} stroke={C.violet} rx={12} />
      <Txt x={560} y={72} size={13} weight={700} fill={C.violet}>STATE 🧠 (memory)</Txt>
      <Txt x={560} y={94} size={11} fill={C.slate}>Data a component OWNS and can change</Txt>
      <Txt x={560} y={110} size={11} fill={C.slate}>const [count, setCount] = useState(0)</Txt>
      <Box x={430} y={126} w={260} h={26} fill={C.white} stroke={C.violet} rx={6} />
      <Txt x={560} y={143} size={11} weight={600}>changing state re-renders the UI</Txt>
      <Txt x={560} y={176} size={10.5} fill={C.slate}>Like the component&apos;s own notepad.</Txt>
      <Txt x={380} y={222} size={11} fill={C.slate} italic>Beginner rule: lift shared data to the parent, pass it down as props, keep local values in state.</Txt>
    </svg>
  );
}

/** Portfolio page blueprint */
export function PortfolioStructureDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="Portfolio page blueprint: hero, about, skills, projects, contact sections stacked vertically">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>Portfolio blueprint — scroll order tells your story</Txt>
      <Box x={140} y={40} w={300} h={236} fill={C.white} stroke={C.border} rx={12} />
      {[
        ["Hero — name + one-line promise + CTA", C.electric],
        ["About — who you are, your journey", C.cyan],
        ["Skills — honest skill bars / tags", C.amber],
        ["Projects — 3–4 best works with links", C.violet],
        ["Contact — email, GitHub, LinkedIn", C.green],
      ].map(([label, color], i) => (
        <g key={label as string}>
          <rect x={156} y={52 + i * 45} width={268} height={36} rx={7} fill={color as string} opacity={0.16} stroke={color as string} />
          <StepBadge x={176} y={70 + i * 45} n={i + 1} color={color as string} />
          <Txt x={192} y={74 + i * 45} size={10.5} anchor="start" weight={600}>{label as string}</Txt>
        </g>
      ))}
      <g>
        <Txt x={520} y={70} size={11.5} weight={700} anchor="start" fill={C.navy}>What makes it professional:</Txt>
        <Txt x={520} y={92} size={10.5} anchor="start" fill={C.slate}>• consistent colours + fonts</Txt>
        <Txt x={520} y={108} size={10.5} anchor="start" fill={C.slate}>• responsive on every screen</Txt>
        <Txt x={520} y={124} size={10.5} anchor="start" fill={C.slate}>• alt text + labels (a11y)</Txt>
        <Txt x={520} y={140} size={10.5} anchor="start" fill={C.slate}>• deployed with a real URL</Txt>
        <Txt x={520} y={156} size={10.5} anchor="start" fill={C.slate}>• README documenting work</Txt>
        <Txt x={520} y={180} size={11.5} weight={700} anchor="start" fill={C.navy}>Honesty matters:</Txt>
        <Txt x={520} y={200} size={10.5} anchor="start" fill={C.slate}>list only skills you can</Txt>
        <Txt x={520} y={216} size={10.5} anchor="start" fill={C.slate}>discuss in an interview.</Txt>
        <Txt x={520} y={240} size={10.5} anchor="start" fill={C.slate}>Describe YOUR role in team</Txt>
        <Txt x={520} y={256} size={10.5} anchor="start" fill={C.slate}>projects accurately.</Txt>
      </g>
    </svg>
  );
}
