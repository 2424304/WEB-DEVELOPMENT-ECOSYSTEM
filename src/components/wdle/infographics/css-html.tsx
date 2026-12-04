import { Box, Txt, Arrow, StepBadge, C, Defs, type DiagramProps } from "./parts";

/** HTML document anatomy tree */
export function HtmlAnatomyDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 330" className="w-full h-auto" role="img" aria-label="HTML document structure: doctype, html containing head and body">
      <Defs />
      <Txt x={50} y={22} size={12} weight={700} anchor="start">A complete HTML page is a family tree of tags:</Txt>

      <Box x={300} y={34} w={160} h={34} fill={C.navy} rx={8} />
      <Txt x={380} y={56} size={12.5} weight={700} fill={C.white}>&lt;!DOCTYPE html&gt;</Txt>
      <Txt x={470} y={56} size={10} fill={C.slate} anchor="start">← tells browser: this is modern HTML</Txt>

      <Arrow x1={380} y1={72} x2={380} y2={92} color={C.slate} />
      <Box x={290} y={96} w={180} h={34} fill={C.electric} rx={8} />
      <Txt x={380} y={118} size={13} weight={700} fill={C.white}>&lt;html&gt;</Txt>
      <Txt x={480} y={118} size={10} fill={C.slate} anchor="start">← everything lives inside</Txt>

      <Arrow x1={310} y1={132} x2={210} y2={158} color={C.slate} />
      <Arrow x1={450} y1={132} x2={550} y2={158} color={C.slate} />

      <Box x={70} y={162} w={280} h={128} fill={C.amberSoft} stroke={C.amber} rx={10} />
      <Box x={90} y={176} w={120} h={30} fill={C.amber} rx={7} />
      <Txt x={150} y={196} size={12.5} weight={700} fill={C.white}>&lt;head&gt;</Txt>
      <Txt x={210} y={224} size={10.5} fill={C.slate} anchor="start">Information ABOUT the page:</Txt>
      <Txt x={100} y={244} size={10.5} fill={C.slate} anchor="start">• &lt;title&gt; — browser tab name</Txt>
      <Txt x={100} y={260} size={10.5} fill={C.slate} anchor="start">• &lt;meta charset&gt; — character set</Txt>
      <Txt x={100} y={276} size={10.5} fill={C.slate} anchor="start">• &lt;link&gt; — connects your CSS</Txt>

      <Box x={410} y={162} w={280} h={128} fill={C.cyanSoft} stroke={C.cyan} rx={10} />
      <Box x={430} y={176} w={120} h={30} fill={C.cyan} rx={7} />
      <Txt x={490} y={196} size={12.5} weight={700} fill={C.white}>&lt;body&gt;</Txt>
      <Txt x={550} y={224} size={10.5} fill={C.slate} anchor="start">Everything the user SEES:</Txt>
      <Txt x={440} y={244} size={10.5} fill={C.slate} anchor="start">• headings &lt;h1&gt;…&lt;h6&gt;, paragraphs</Txt>
      <Txt x={440} y={260} size={10.5} fill={C.slate} anchor="start">• images, links, lists</Txt>
      <Txt x={440} y={276} size={10.5} fill={C.slate} anchor="start">• buttons and forms</Txt>

      <Txt x={380} y={318} size={11} fill={C.slate} italic>Rule of thumb: head = brain (invisible), body = face (visible).</Txt>
    </svg>
  );
}

/** Element anatomy: opening tag, content, closing tag, attribute */
export function HtmlElementsDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 260" className="w-full h-auto" role="img" aria-label="Anatomy of an HTML element with tag, attribute and content">
      <Defs />
      <Box x={70} y={60} w={620} h={56} fill={C.slateSoft} stroke={C.border} rx={10} />
      <rect x={70} y={60} width={96} height={56} rx={10} fill={C.electricSoft} stroke={C.electric} />
      <rect x={166} y={60} width={230} height={56} fill={C.greenSoft} stroke={C.green} />
      <rect x={396} y={60} width={172} height={56} fill={C.amberSoft} stroke={C.amber} />
      <rect x={568} y={60} width={122} height={56} rx={10} fill={C.redSoft} stroke={C.red} />

      <Txt x={118} y={94} size={14} weight={700} fill={C.electric}>&lt;p&gt;</Txt>
      <Txt x={281} y={94} size={14} fill={C.green} weight={600}>Welcome to WDLE</Txt>
      <Txt x={482} y={94} size={14} weight={700} fill={C.amber}>class=&quot;intro&quot;</Txt>
      <Txt x={629} y={94} size={14} weight={700} fill={C.red}>&lt;/p&gt;</Txt>

      <Arrow x1={118} y1={122} x2={118} y2={148} color={C.electric} />
      <Arrow x1={281} y1={122} x2={281} y2={148} color={C.green} />
      <Arrow x1={482} y1={122} x2={482} y2={148} color={C.amber} />
      <Arrow x1={629} y1={122} x2={629} y2={148} color={C.red} />

      <Box x={40} y={152} w={156} h={62} fill={C.white} stroke={C.electric} rx={8} />
      <Txt x={118} y={174} size={12} weight={700} fill={C.electric}>OPENING TAG</Txt>
      <Txt x={118} y={190} size={10.5} fill={C.slate}>Starts the element</Txt>
      <Txt x={118} y={204} size={10.5} fill={C.slate}>(element type in &lt;&gt;)</Txt>

      <Box x={208} y={152} w={146} h={62} fill={C.white} stroke={C.green} rx={8} />
      <Txt x={281} y={174} size={12} weight={700} fill={C.green}>CONTENT</Txt>
      <Txt x={281} y={190} size={10.5} fill={C.slate}>What is displayed</Txt>
      <Txt x={281} y={204} size={10.5} fill={C.slate}>on the page</Txt>

      <Box x={366} y={152} w={164} h={62} fill={C.white} stroke={C.amber} rx={8} />
      <Txt x={448} y={174} size={12} weight={700} fill={C.amber}>ATTRIBUTE</Txt>
      <Txt x={448} y={190} size={10.5} fill={C.slate}>Extra info about</Txt>
      <Txt x={448} y={204} size={10.5} fill={C.slate}>the element (name=&quot;value&quot;)</Txt>

      <Box x={552} y={152} w={148} h={62} fill={C.white} stroke={C.red} rx={8} />
      <Txt x={626} y={174} size={12} weight={700} fill={C.red}>CLOSING TAG</Txt>
      <Txt x={626} y={190} size={10.5} fill={C.slate}>Ends the element</Txt>
      <Txt x={626} y={204} size={10.5} fill={C.slate}>note the slash /</Txt>

      <Txt x={380} y={244} size={11} fill={C.slate} italic>void elements like &lt;img&gt; and &lt;br&gt; have no closing tag and no content.</Txt>
    </svg>
  );
}

/** Semantic page layout regions */
export function SemanticLayoutDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 340" className="w-full h-auto" role="img" aria-label="Semantic HTML page layout with header, nav, main, aside and footer regions">
      <Defs />
      <Box x={120} y={26} w={420} h={290} fill={C.white} stroke={C.border} rx={12} />

      <Box x={136} y={40} w={388} h={36} fill={C.electric} rx={6} />
      <Txt x={330} y={62} size={12} weight={700} fill={C.white}>&lt;header&gt; — logo + site title</Txt>
      <Box x={136} y={82} w={388} h={30} fill={C.navy} rx={6} />
      <Txt x={330} y={101} size={11} weight={600} fill={C.white}>&lt;nav&gt; — menu links (Home  Courses  Contact)</Txt>
      <Box x={136} y={118} w={252} h={140} fill={C.cyanSoft} stroke={C.cyan} rx={6} />
      <Txt x={262} y={140} size={12} weight={700} fill={C.cyan}>&lt;main&gt;</Txt>
      <Txt x={262} y={158} size={10.5} fill={C.slate}>The main content of</Txt>
      <Txt x={262} y={172} size={10.5} fill={C.slate}>THIS page. Only one</Txt>
      <Txt x={262} y={186} size={10.5} fill={C.slate}>&lt;main&gt; per page.</Txt>
      <Box x={152} y={200} w={220} h={44} fill={C.white} stroke={C.cyan} rx={6} />
      <Txt x={262} y={218} size={10.5} weight={600}>&lt;article&gt; / &lt;section&gt;</Txt>
      <Txt x={262} y={234} size={9.5} fill={C.slate}>a self-contained block of content</Txt>
      <Box x={396} y={118} w={128} h={140} fill={C.violetSoft} stroke={C.violet} rx={6} />
      <Txt x={460} y={140} size={11.5} weight={700} fill={C.violet}>&lt;aside&gt;</Txt>
      <Txt x={460} y={158} size={10} fill={C.slate}>related extras:</Txt>
      <Txt x={460} y={172} size={10} fill={C.slate}>sidebar, ads,</Txt>
      <Txt x={460} y={186} size={10} fill={C.slate}>related links</Txt>
      <Box x={136} y={266} w={388} h={36} fill={C.slateSoft} stroke={C.slate} rx={6} />
      <Txt x={330} y={288} size={11.5} weight={700} fill={C.slate}>&lt;footer&gt; — copyright, contact, links</Txt>

      <Txt x={620} y={56} size={11} weight={700} anchor="start" fill={C.navy}>Why semantic tags?</Txt>
      <g>
        <Txt x={620} y={78} size={10.5} anchor="start" fill={C.slate}>1. Screen readers</Txt>
        <Txt x={620} y={92} size={10.5} anchor="start" fill={C.slate}>   can navigate</Txt>
        <Txt x={620} y={112} size={10.5} anchor="start" fill={C.slate}>2. Better SEO</Txt>
        <Txt x={620} y={126} size={10.5} anchor="start" fill={C.slate}>   (Google reads it)</Txt>
        <Txt x={620} y={146} size={10.5} anchor="start" fill={C.slate}>3. Easier to style</Txt>
        <Txt x={620} y={160} size={10.5} anchor="start" fill={C.slate}>   and to read code</Txt>
        <Txt x={620} y={180} size={10.5} anchor="start" fill={C.slate}>4. &lt;div&gt; means</Txt>
        <Txt x={620} y={194} size={10.5} anchor="start" fill={C.slate}>   nothing — use it</Txt>
        <Txt x={620} y={208} size={10.5} anchor="start" fill={C.slate}>   only when no</Txt>
        <Txt x={620} y={222} size={10.5} anchor="start" fill={C.slate}>   semantic tag fits</Txt>
      </g>
    </svg>
  );
}

/** CSS box model */
export function BoxModelDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 340" className="w-full h-auto" role="img" aria-label="CSS box model: content, padding, border and margin layers">
      <Defs />
      <rect x={130} y={40} width={420} height={270} fill={C.slateSoft} stroke={C.slate} strokeDasharray="6 4" rx={12} />
      <Txt x={340} y={62} size={12.5} weight={700} fill={C.slate}>MARGIN — space OUTSIDE (transparent)</Txt>
      <rect x={170} y={78} width={340} height={196} fill={C.amberSoft} stroke={C.amber} rx={10} />
      <Txt x={340} y={99} size={12} weight={700} fill={C.amber}>BORDER — the edge line</Txt>
      <rect x={205} y={112} width={270} height={130} fill={C.greenSoft} stroke={C.green} rx={8} />
      <Txt x={340} y={132} size={11.5} weight={700} fill={C.green}>PADDING — space INSIDE</Txt>
      <rect x={250} y={146} width={180} height={62} fill={C.electric} rx={6} />
      <Txt x={340} y={172} size={13} weight={700} fill={C.white}>CONTENT</Txt>
      <Txt x={340} y={189} size={10.5} fill={C.electricSoft}>text, image…</Txt>

      <g>
        <Txt x={620} y={56} size={11.5} weight={700} anchor="start" fill={C.navy}>Remember it like luggage:</Txt>
        <Txt x={620} y={82} size={10.5} anchor="start" fill={C.electric}>1. Content — what you packed</Txt>
        <Txt x={620} y={106} size={10.5} anchor="start" fill={C.green}>2. Padding — bubble wrap inside</Txt>
        <Txt x={620} y={130} size={10.5} anchor="start" fill={C.amber}>3. Border — the suitcase shell</Txt>
        <Txt x={620} y={154} size={10.5} anchor="start" fill={C.slate}>4. Margin — space between bags</Txt>
      </g>

      <g>
        <Txt x={620} y={196} size={11.5} weight={700} anchor="start" fill={C.navy}>Shorthand:</Txt>
        <Txt x={620} y={218} size={10.5} anchor="start" fill={C.slate}>padding: 10px 20px;</Txt>
        <Txt x={620} y={234} size={10.5} anchor="start" fill={C.slate}>= 10px top/bottom,</Txt>
        <Txt x={620} y={250} size={10.5} anchor="start" fill={C.slate}>20px left/right</Txt>
        <Txt x={620} y={272} size={10.5} anchor="start" fill={C.slate}>Top → Right →</Txt>
        <Txt x={620} y={288} size={10.5} anchor="start" fill={C.slate}>Bottom → Left (clockwise)</Txt>
      </g>
    </svg>
  );
}

/** Where CSS comes from + cascade priority */
export function CssCascadeDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="Three ways to add CSS and the cascade priority order">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>Three ways to add CSS to a page</Txt>
      <Box x={40} y={44} w={210} h={92} fill={C.slateSoft} stroke={C.slate} rx={10} />
      <Txt x={145} y={68} size={12} weight={700}>1. Inline (inside tag)</Txt>
      <Txt x={145} y={86} size={10} fill={C.slate}>&lt;p style=&quot;color:red&quot;&gt;</Txt>
      <Txt x={145} y={102} size={10} fill={C.slate}>quick tests only</Txt>
      <Box x={275} y={44} w={210} h={92} fill={C.white} stroke={C.electric} rx={10} />
      <Txt x={380} y={68} size={12} weight={700} fill={C.electric}>2. Internal (&lt;style&gt;)</Txt>
      <Txt x={380} y={86} size={10} fill={C.slate}>CSS inside the HTML file&apos;s head</Txt>
      <Txt x={380} y={102} size={10} fill={C.slate}>single-page demos</Txt>
      <Box x={510} y={44} w={210} h={92} fill={C.greenSoft} stroke={C.green} rx={10} />
      <Txt x={615} y={68} size={12} weight={700} fill={C.green}>3. External file ✅</Txt>
      <Txt x={615} y={86} size={10} fill={C.slate}>&lt;link rel=&quot;stylesheet&quot;&gt;</Txt>
      <Txt x={615} y={102} size={10} fill={C.slate}>best for real projects</Txt>

      <Txt x={380} y={172} size={13} weight={700}>If rules conflict, the CASCADE decides the winner</Txt>
      <g>
        <Box x={70} y={192} w={150} h={54} fill={C.slateSoft} stroke={C.slate} rx={8} />
        <Txt x={145} y={214} size={11} weight={700}>Default browser</Txt>
        <Txt x={145} y={230} size={10.5} fill={C.slate}>weakest</Txt>
        <Arrow x1={222} y1={219} x2={246} y2={219} color={C.slate} />
        <Box x={250} y={192} w={150} h={54} fill={C.cyanSoft} stroke={C.cyan} rx={8} />
        <Txt x={325} y={214} size={11} weight={700}>External file</Txt>
        <Txt x={325} y={230} size={10.5} fill={C.slate}>styles.css</Txt>
        <Arrow x1={402} y1={219} x2={426} y2={219} color={C.slate} />
        <Box x={430} y={192} w={140} h={54} fill={C.amberSoft} stroke={C.amber} rx={8} />
        <Txt x={500} y={214} size={11} weight={700}>&lt;style&gt; block</Txt>
        <Txt x={500} y={230} size={10.5} fill={C.slate}>internal</Txt>
        <Arrow x1={572} y1={219} x2={596} y2={219} color={C.slate} />
        <Box x={600} y={192} w={120} h={54} fill={C.electric} rx={8} />
        <Txt x={660} y={214} size={11} weight={700} fill={C.white}>Inline style</Txt>
        <Txt x={660} y={230} size={10.5} fill={C.electricSoft}>strongest</Txt>
      </g>
      <Txt x={380} y={278} size={11} fill={C.slate} italic>Later rules and more specific selectors also beat earlier / general ones.</Txt>
    </svg>
  );
}

/** Specificity ladder */
export function CssSpecificityDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 240" className="w-full h-auto" role="img" aria-label="CSS specificity ladder from element selectors to inline styles and important">
      <Defs />
      <Txt x={380} y={26} size={13} weight={700}>Which rule wins? The specificity ladder (weakest → strongest)</Txt>
      {[
        ["p { }", "Element selector", "styles ALL paragraphs", C.slate],
        [".intro { }", "Class selector", "styles elements with class=\"intro\"", C.cyan],
        ["#top { }", "ID selector", "styles ONE unique element", C.violet],
        ["style=\"…\"", "Inline style", "written on the element itself", C.amber],
        ["!important", "Nuclear option", "rarely needed — avoid it", C.red],
      ].map(([code, name, note, color], i) => {
        const x = 40 + i * 138;
        const h = 90 + i * 14;
        const y = 190 - h;
        return (
          <g key={code}>
            <Box x={x} y={y} w={122} h={h} fill={C.white} stroke={color as string} rx={8} />
            <rect x={x} y={y} width={122} height={30} rx={8} fill={color as string} />
            <Txt x={x + 61} y={y + 20} size={11} weight={700} fill={C.white}>{code as string}</Txt>
            <Txt x={x + 61} y={y + 48} size={10.5} weight={700}>{name as string}</Txt>
            <Txt x={x + 61} y={y + 64} size={9.5} fill={C.slate}>{note as string}</Txt>
            <StepBadge x={x + 61} y={y + h - 16} n={i + 1} color={color as string} />
          </g>
        );
      })}
      <Txt x={380} y={224} size={11} fill={C.slate} italic>Think of it as &quot;how closely does this rule point at the exact element?&quot;</Txt>
    </svg>
  );
}

/** Flexbox main / cross axes */
export function FlexboxAxesDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 320" className="w-full h-auto" role="img" aria-label="Flexbox container with main axis and cross axis, direction row">
      <Defs />
      <Box x={60} y={60} w={420} h={170} fill={C.slateSoft} stroke={C.electric} rx={10} dashed />
      <Txt x={270} y={48} size={12} weight={700} fill={C.electric}>display: flex  (the container)</Txt>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Box x={84 + i * 100} y={92} w={80} h={80} fill={C.electricSoft} stroke={C.electric} rx={8} />
          <Txt x={124 + i * 100} y={138} size={14} weight={700} fill={C.electric}>{i + 1}</Txt>
        </g>
      ))}
      <Arrow x1={60} y1={205} x2={478} y2={205} color={C.amber} width={3} />
      <Txt x={270} y={228} size={12} weight={700} fill={C.amber}>MAIN AXIS — direction items flow (row = left → right)</Txt>
      <Arrow x1={500} y1={60} x2={500} y2={228} color={C.violet} width={3} />
      <Txt x={516} y={90} size={12} weight={700} fill={C.violet} anchor="start">CROSS AXIS</Txt>
      <Txt x={516} y={106} size={11} fill={C.slate} anchor="start">perpendicular —</Txt>
      <Txt x={516} y={121} size={11} fill={C.slate} anchor="start">items stack here</Txt>

      <Txt x={60} y={262} size={11.5} weight={700} anchor="start" fill={C.navy}>justify-content → aligns along the MAIN axis</Txt>
      <Txt x={60} y={280} size={11.5} weight={700} anchor="start" fill={C.navy}>align-items → aligns along the CROSS axis</Txt>
      <Txt x={60} y={298} size={11.5} weight={700} anchor="start" fill={C.navy}>gap → fixed spacing between items</Txt>
      <Txt x={640} y={262} size={11} fill={C.slate} anchor="start">flex-direction: column</Txt>
      <Txt x={640} y={278} size={11} fill={C.slate} anchor="start">just swaps which</Txt>
      <Txt x={640} y={294} size={11} fill={C.slate} anchor="start">axis is &quot;main&quot;.</Txt>
    </svg>
  );
}

/** Flexbox justify-content values */
export function FlexboxAlignDiagram(_: DiagramProps) {
  const rows: [string, number[]][] = [
    ["flex-start", [0, 1, 2]],
    ["center", [1, 2, 3]],
    ["flex-end", [2, 3, 4]],
    ["space-between", [0, 2, 4]],
  ];
  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="How justify-content values position flex items">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>justify-content: where items sit on the main axis</Txt>
      {rows.map(([label, slots], i) => {
        const y = 40 + i * 62;
        return (
          <g key={label}>
            <Box x={150} y={y} w={430} h={46} fill={C.slateSoft} stroke={C.border} rx={8} />
            {slots.map((s, j) => (
              <rect key={j} x={170 + s * 86} y={y + 9} width={66} height={28} rx={5} fill={C.electric} opacity={0.85} />
            ))}
            <Txt x={80} y={y + 28} size={11.5} weight={700} fill={C.electric}>{label}</Txt>
          </g>
        );
      })}
      <Txt x={604} y={70} size={10.5} fill={C.slate} anchor="start">← pack to the start</Txt>
      <Txt x={604} y={132} size={10.5} fill={C.slate} anchor="start">← centered group</Txt>
      <Txt x={604} y={194} size={10.5} fill={C.slate} anchor="start">← pack to the end</Txt>
      <Txt x={604} y={256} size={10.5} fill={C.slate} anchor="start">← equal gaps</Txt>
      <Txt x={380} y={288} size={11} fill={C.slate} italic>flex-wrap: wrap lets items move to a new line when they run out of room.</Txt>
    </svg>
  );
}

/** CSS Grid structure */
export function GridStructureDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 330" className="w-full h-auto" role="img" aria-label="CSS Grid with rows, columns, gaps and a spanning item">
      <Defs />
      <Txt x={380} y={26} size={13} weight={700}>Grid = rows × columns. You design the layout first, then place items.</Txt>
      <Box x={120} y={46} w={380} h={240} fill={C.slateSoft} stroke={C.electric} rx={10} dashed />
      {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
        <g key={`${r}-${c}`}>
          {!(r === 0 && c === 0) && !(r === 0 && c === 1) ? (
            <rect x={140 + c * 120} y={66 + r * 74} width={100} height={54} rx={6} fill={C.white} stroke={C.electric} />
          ) : null}
        </g>
      )))}
      <rect x={140} y={66} width={220} height={54} rx={6} fill={C.amber} />
      <Txt x={250} y={97} size={11.5} weight={700} fill={C.white}>spans 2 columns</Txt>
      {["3", "4", "5", "6", "7", "8"].map((n, i) => {
        const r = Math.floor(i / 3) + 1;
        const c = i % 3;
        return <Txt key={n} x={190 + c * 120} y={97 + r * 74} size={13} weight={700} fill={C.electric}>{n}</Txt>;
      })}
      <Txt x={250} y={120} size={10.5} fill={C.slate}>1</Txt>
      <Txt x={370} y={120} size={10.5} fill={C.slate}>2</Txt>
      <Arrow x1={510} y1={92} x2={560} y2={92} color={C.electric} />
      <Txt x={570} y={80} size={11} anchor="start" weight={600} fill={C.electric}>column gap</Txt>
      <Arrow x1={305} y1={292} x2={305} y2={312} color={C.electric} />
      <Txt x={315} y={310} size={11} anchor="start" weight={600} fill={C.electric}>row gap</Txt>

      <Txt x={560} y={130} size={11.5} weight={700} anchor="start" fill={C.navy}>grid-template-columns:</Txt>
      <Txt x={560} y={148} size={11.5} anchor="start" fill={C.electric} weight={600}>repeat(3, 1fr)</Txt>
      <Txt x={560} y={166} size={10.5} anchor="start" fill={C.slate}>3 equal columns</Txt>
      <Txt x={560} y={184} size={10.5} anchor="start" fill={C.slate}>(1fr = one fraction</Txt>
      <Txt x={560} y={198} size={10.5} anchor="start" fill={C.slate}>of free space)</Txt>
      <Txt x={560} y={224} size={11.5} anchor="start" weight={700} fill={C.navy}>gap: 16px;</Txt>
      <Txt x={560} y={242} size={10.5} anchor="start" fill={C.slate}>spacing between</Txt>
      <Txt x={560} y={256} size={10.5} anchor="start" fill={C.slate}>rows AND columns</Txt>
      <Txt x={380} y={318} size={11} fill={C.slate} italic>Grid is 2-D (rows + columns). Flexbox is 1-D. Use Grid for page layouts.</Txt>
    </svg>
  );
}

/** Mobile-first breakpoints */
export function ResponsiveBreakpointsDiagram(_: DiagramProps) {
  const devices = [
    { name: "Mobile", w: 70, h: 120, label: "≈ < 640px", base: true },
    { name: "Tablet", w: 100, h: 130, label: "≥ 640px", base: false },
    { name: "Laptop", w: 160, h: 110, label: "≥ 1024px", base: false },
    { name: "Desktop", w: 210, h: 130, label: "≥ 1280px", base: false },
  ];
  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="Mobile-first responsive design with media query breakpoints for tablet, laptop and desktop">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>MOBILE-FIRST: design for the small screen, then add breakpoints</Txt>
      {devices.map((d, i) => {
        const x = 60 + i * 180;
        const y = 150 - d.h;
        return (
          <g key={d.name}>
            <Box x={x} y={y} w={d.w} h={d.h} fill={d.base ? C.electricSoft : C.slateSoft} stroke={C.electric} rx={8} />
            <rect x={x + 8} y={y + 8} width={d.w - 16} height={10} rx={3} fill={C.electric} opacity={0.7} />
            <rect x={x + 8} y={y + 24} width={d.w - 30} height={7} rx={3} fill={C.border} />
            <rect x={x + 8} y={y + 37} width={d.w - 22} height={7} rx={3} fill={C.border} />
            {d.base ? (
              <>
                <Txt x={x + d.w / 2} y={y + d.h + 22} size={11.5} weight={700} fill={C.electric}>{d.name}</Txt>
                <Txt x={x + d.w / 2} y={y + d.h + 37} size={10} fill={C.slate}>{d.label}</Txt>
                <Box x={x - 8} y={y - 26} w={d.w + 16} h={20} fill={C.electric} rx={10} />
                <Txt x={x + d.w / 2} y={y - 12} size={9.5} weight={700} fill={C.white}>START HERE</Txt>
              </>
            ) : (
              <>
                <Txt x={x + d.w / 2} y={y + d.h + 22} size={11.5} weight={700}>{d.name}</Txt>
                <Txt x={x + d.w / 2} y={y + d.h + 37} size={10} fill={C.slate}>{d.label}</Txt>
                <Txt x={x + d.w / 2} y={y - 10} size={10} fill={C.slate}>@media (min-width: …)</Txt>
              </>
            )}
            {i < 3 && <Arrow x1={x + d.w + 12} y1={150} x2={x + 168} y2={150} color={C.slate} width={2} />}
          </g>
        );
      })}
      <Box x={60} y={216} w={640} h={62} fill={C.slateSoft} stroke={C.border} rx={10} />
      <Txt x={380} y={238} size={11.5} weight={700} anchor="start" fill={C.navy}>@media (min-width: 640px) {"{"}</Txt>
      <Txt x={392} y={256} size={11.5} anchor="start" fill={C.slate}>.cards {"{"} grid-template-columns: repeat(3, 1fr); {"}"}</Txt>
      <Txt x={380} y={272} size={11.5} weight={700} anchor="start" fill={C.navy}>{"}"}</Txt>
      <Txt x={90} y={246} size={10.5} anchor="start" fill={C.slate}>base (mobile)</Txt>
      <Txt x={90} y={262} size={10.5} anchor="start" fill={C.slate}>styles apply</Txt>
      <Txt x={90} y={278} size={10.5} anchor="start" fill={C.slate}>always…</Txt>
    </svg>
  );
}

/** Viewport meta + media query anatomy */
export function MediaQueryDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 210" className="w-full h-auto" role="img" aria-label="Anatomy of a media query and the viewport meta tag">
      <Defs />
      <Txt x={380} y={24} size={13} weight={700}>The two lines that make responsiveness possible</Txt>
      <Box x={60} y={44} w={640} h={54} fill={C.white} stroke={C.border} rx={10} />
      <rect x={60} y={44} width={200} height={54} rx={10} fill={C.amberSoft} stroke={C.amber} />
      <Txt x={160} y={76} size={11.5} weight={700} fill={C.amber}>&lt;meta name=&quot;viewport&quot;&gt;</Txt>
      <Txt x={280} y={66} size={11} anchor="start" fill={C.slate}>In &lt;head&gt;: tells phones to use their real screen</Txt>
      <Txt x={280} y={82} size={11} anchor="start" fill={C.slate}>width instead of pretending to be a desktop.</Txt>

      <Box x={60} y={116} w={640} h={70} fill={C.white} stroke={C.border} rx={10} />
      <rect x={60} y={116} width={130} height={70} rx={10} fill={C.electricSoft} stroke={C.electric} />
      <Txt x={125} y={146} size={11.5} weight={700} fill={C.electric}>@media</Txt>
      <Txt x={125} y={162} size={10} fill={C.slate}>&quot;only apply this…&quot;</Txt>
      <rect x={190} y={116} width={190} height={70} fill={C.cyanSoft} stroke={C.cyan} />
      <Txt x={285} y={146} size={11.5} weight={700} fill={C.cyan}>(min-width: 768px)</Txt>
      <Txt x={285} y={162} size={10} fill={C.slate}>…when the screen is</Txt>
      <Txt x={285} y={176} size={10} fill={C.slate}>at least 768px wide…</Txt>
      <rect x={380} y={116} width={100} height={70} fill={C.slateSoft} stroke={C.slate} />
      <Txt x={430} y={156} size={11.5} weight={700} fill={C.slate}>{"{ … }"}</Txt>
      <Txt x={500} y={146} size={11} anchor="start" fill={C.slate}>…run these CSS rules.</Txt>
      <Txt x={500} y={162} size={11} anchor="start" fill={C.slate}>Without this tag, media</Txt>
      <Txt x={500} y={176} size={11} anchor="start" fill={C.slate}>queries misbehave on phones.</Txt>
    </svg>
  );
}
