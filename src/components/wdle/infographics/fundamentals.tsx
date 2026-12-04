import { Box, Txt, Arrow, StepBadge, PersonIcon, ScreenIcon, ServerIcon, DatabaseIcon, GlobeIcon, C, Defs, type DiagramProps } from "./parts";

/** Browser requests a page from a web server; server responds. */
export function ClientServerDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="Client-server architecture: browser sends a request to a web server, the server sends back a response">
      <Defs />
      <Box x={40} y={70} w={200} h={170} fill={C.electricSoft} stroke={C.electric} />
      <ScreenIcon x={118} y={105} />
      <PersonIcon x={140} y={90} s={0.9} />
      <Txt x={140} y={190} size={14} weight={700}>CLIENT</Txt>
      <Txt x={140} y={208} size={11} fill={C.slate}>Your browser</Txt>
      <Txt x={140} y={222} size={11} fill={C.slate}>(Chrome, Firefox…)</Txt>

      <Box x={520} y={70} w={200} h={170} fill={C.slateSoft} stroke={C.navySoft} />
      <ServerIcon x={596} y={92} />
      <Txt x={620} y={190} size={14} weight={700}>WEB SERVER</Txt>
      <Txt x={620} y={208} size={11} fill={C.slate}>Stores your website</Txt>
      <Txt x={620} y={222} size={11} fill={C.slate}>(HTML, CSS, JS files)</Txt>

      <Arrow x1={246} y1={128} x2={514} y2={128} color={C.electric} width={2.5} />
      <Box x={322} y={110} w={116} h={30} fill={C.white} stroke={C.electric} rx={15} />
      <Txt x={380} y={129} size={11.5} weight={700} fill={C.electric}>REQUEST</Txt>
      <Txt x={380} y={97} size={10.5} fill={C.slate}>&quot;Give me index.html&quot;</Txt>

      <Arrow x1={514} y1={182} x2={246} y2={182} color={C.green} width={2.5} />
      <Box x={322} y={164} w={116} h={30} fill={C.white} stroke={C.green} rx={15} />
      <Txt x={380} y={183} size={11.5} weight={700} fill={C.green}>RESPONSE</Txt>
      <Txt x={380} y={214} size={10.5} fill={C.slate}>Files travel back</Txt>

      <GlobeIcon x={380} y={62} r={13} />
      <Txt x={380} y={38} size={11} fill={C.slate} weight={600}>The Internet connects them</Txt>
      <Txt x={380} y={262} size={11} fill={C.slate} italic>Every website visit is this same request → response cycle.</Txt>
    </svg>
  );
}

/** Step flow: type URL → DNS → server → HTML → CSS/JS → rendered page */
export function WebPageLoadDiagram(_: DiagramProps) {
  const steps = [
    { t: "You type a URL", d: "dsvv.ac.in", c: C.electric },
    { t: "DNS finds the server", d: "name → IP address", c: C.violet },
    { t: "Browser asks server", d: "HTTP request", c: C.electric },
    { t: "Server sends HTML", d: "HTTP response", c: C.navySoft },
    { t: "Browser loads CSS & JS", d: "extra files fetched", c: C.cyan },
    { t: "Page is rendered", d: "you see the site", c: C.green },
  ];
  return (
    <svg viewBox="0 0 760 210" className="w-full h-auto" role="img" aria-label="Six-step flow of how a browser loads a webpage">
      <Defs />
      {steps.map((s, i) => {
        const x = 18 + i * 124;
        return (
          <g key={s.t}>
            <Box x={x} y={54} w={106} h={92} fill={C.white} stroke={s.c} />
            <rect x={x} y={54} width={106} height={6} rx={3} fill={s.c} />
            <StepBadge x={x + 20} y={82} n={i + 1} color={s.c} />
            <Txt x={x + 53} y={112} size={11.5} weight={700}>{s.t}</Txt>
            <Txt x={x + 53} y={128} size={10} fill={C.slate}>{s.d}</Txt>
            {i < steps.length - 1 && <Arrow x1={x + 108} y1={100} x2={x + 122} y2={100} color={C.slate} width={2} />}
          </g>
        );
      })}
      <Txt x={380} y={36} size={13} weight={700} anchor="start">What happens when you open a website?</Txt>
      <Txt x={380} y={188} size={11} fill={C.slate} italic>All of this usually happens in less than a second.</Txt>
    </svg>
  );
}

/** URL anatomy: protocol, domain, path */
export function UrlAnatomyDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 250" className="w-full h-auto" role="img" aria-label="Anatomy of a URL: protocol, domain name and path">
      <Defs />
      <Box x={60} y={70} w={640} h={54} fill={C.slateSoft} stroke={C.border} rx={10} />
      <rect x={60} y={70} width={168} height={54} rx={10} fill={C.electricSoft} stroke={C.electric} />
      <rect x={228} y={70} width={252} height={54} fill={C.amberSoft} stroke={C.amber} />
      <rect x={480} y={70} width={220} height={54} rx={10} fill={C.greenSoft} stroke={C.green} />
      <Txt x={144} y={103} size={17} weight={700} fill={C.electric}>https://</Txt>
      <Txt x={354} y={103} size={17} weight={700} fill={C.amber}>www.dsvv.ac.in</Txt>
      <Txt x={590} y={103} size={17} weight={700} fill={C.green}>/admissions</Txt>

      <Arrow x1={144} y1={132} x2={144} y2={158} color={C.electric} />
      <Arrow x1={354} y1={132} x2={354} y2={158} color={C.amber} />
      <Arrow x1={590} y1={132} x2={590} y2={158} color={C.green} />

      <Box x={72} y={162} w={144} h={58} fill={C.white} stroke={C.electric} />
      <Txt x={144} y={182} size={12} weight={700} fill={C.electric}>PROTOCOL</Txt>
      <Txt x={144} y={198} size={10.5} fill={C.slate}>How to talk.</Txt>
      <Txt x={144} y={211} size={10.5} fill={C.slate}>https = secure 🔒</Txt>

      <Box x={264} y={162} w={180} h={58} fill={C.white} stroke={C.amber} />
      <Txt x={354} y={182} size={12} weight={700} fill={C.amber}>DOMAIN NAME</Txt>
      <Txt x={354} y={198} size={10.5} fill={C.slate}>The website&apos;s address.</Txt>
      <Txt x={354} y={211} size={10.5} fill={C.slate}>DNS converts to an IP.</Txt>

      <Box x={486} y={162} w={208} h={58} fill={C.white} stroke={C.green} />
      <Txt x={590} y={182} size={12} weight={700} fill={C.green}>PATH</Txt>
      <Txt x={590} y={198} size={10.5} fill={C.slate}>Which page on the site,</Txt>
      <Txt x={590} y={211} size={10.5} fill={C.slate}>like a folder / file name.</Txt>
    </svg>
  );
}

/** Static vs dynamic comparison */
export function StaticDynamicDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 280" className="w-full h-auto" role="img" aria-label="Static websites serve the same files to everyone; dynamic websites generate pages per request">
      <Defs />
      <Txt x={190} y={34} size={14} weight={700} fill={C.electric}>STATIC WEBSITE</Txt>
      <Txt x={570} y={34} size={14} weight={700} fill={C.violet}>DYNAMIC WEBSITE</Txt>

      <Box x={40} y={70} w={110} h={64} fill={C.electricSoft} stroke={C.electric} />
      <Txt x={95} y={96} size={11.5} weight={700}>Same HTML</Txt>
      <Txt x={95} y={112} size={11.5} weight={700}>file</Txt>

      <Arrow x1={152} y1={102} x2={210} y2={102} color={C.slate} />

      <Box x={214} y={70} w={150} h={64} fill={C.white} stroke={C.border} />
      <ServerIcon x={265} y={76} color={C.navySoft} />
      <Txt x={289} y={96} size={11} weight={600}>Web Server</Txt>
      <Txt x={289} y={112} size={10} fill={C.slate}>sends file as-is</Txt>

      <Arrow x1={366} y1={102} x2={424} y2={102} color={C.slate} />
      <Box x={428} y={70} w={110} h={64} fill={C.greenSoft} stroke={C.green} />
      <Txt x={483} y={98} size={11.5} weight={700}>Everyone</Txt>
      <Txt x={483} y={114} size={11.5} weight={700}>sees the same</Txt>

      <Txt x={95} y={168} size={11} fill={C.slate}>Portfolio, docs, event page.</Txt>
      <Txt x={95} y={184} size={11} fill={C.slate}>Fast, simple, easy to host.</Txt>

      <Box x={420} y={200} w={320} h={2} fill="none" />

      <Box x={420} y={70} w={110} h={64} fill={C.violetSoft} stroke={C.violet} />
      <Txt x={475} y={96} size={11.5} weight={700}>Browser</Txt>
      <Txt x={475} y={112} size={11.5} weight={700}>request</Txt>

      <Arrow x1={532} y1={102} x2={578} y2={102} color={C.slate} />
      <Box x={582} y={58} w={160} h={86} fill={C.white} stroke={C.violet} />
      <Txt x={662} y={80} size={11} weight={700}>Server + code</Txt>
      <Txt x={662} y={96} size={10} fill={C.slate}>builds the page</Txt>
      <Txt x={662} y={110} size={10} fill={C.slate}>for each request</Txt>
      <DatabaseIcon x={592} y={116} color={C.violet} />

      <Arrow x1={582} y1={102} x2={536} y2={130} color={C.slate} />
      <Box x={420} y={168} w={110} h={64} fill={C.greenSoft} stroke={C.green} />
      <Txt x={475} y={196} size={11.5} weight={700}>Personalised</Txt>
      <Txt x={475} y={212} size={11.5} weight={700}>page</Txt>

      <Txt x={570} y={168} size={11} fill={C.slate}>Login sites, dashboards,</Txt>
      <Txt x={570} y={184} size={11} fill={C.slate}>online stores, search.</Txt>

      <Box x={40} y={216} w={330} h={44} fill={C.amberSoft} stroke={C.amber} rx={8} />
      <Txt x={205} y={234} size={11} weight={700} fill={C.amber}>You will build static sites first</Txt>
      <Txt x={205} y={249} size={10.5} fill={C.slate}>HTML + CSS + JS (browser does the work)</Txt>
      <Box x={400} y={216} w={320} h={44} fill={C.violetSoft} stroke={C.violet} rx={8} />
      <Txt x={560} y={234} size={11} weight={700} fill={C.violet}>Dynamic needs a backend later</Txt>
      <Txt x={560} y={249} size={10.5} fill={C.slate}>Node.js, PHP, databases… advanced topic</Txt>
    </svg>
  );
}

/** Frontend vs backend split */
export function FrontendBackendDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="Frontend runs in the browser, backend runs on the server, they talk over HTTP">
      <Defs />
      <Box x={50} y={62} w={290} h={200} fill={C.electricSoft} stroke={C.electric} rx={14} />
      <Txt x={195} y={92} size={15} weight={700} fill={C.electric}>FRONTEND</Txt>
      <Txt x={195} y={110} size={11.5} fill={C.slate}>Everything the user sees &amp; clicks</Txt>
      <Txt x={195} y={124} size={11.5} fill={C.slate}>Runs inside the browser</Txt>
      <Box x={80} y={142} w={70} h={40} fill={C.white} stroke={C.electric} rx={8} />
      <Txt x={115} y={166} size={12} weight={700} fill={C.electric}>HTML</Txt>
      <Box x={160} y={142} w={70} h={40} fill={C.white} stroke={C.cyan} rx={8} />
      <Txt x={195} y={166} size={12} weight={700} fill={C.cyan}>CSS</Txt>
      <Box x={240} y={142} w={70} h={40} fill={C.white} stroke={C.amber} rx={8} />
      <Txt x={275} y={166} size={11.5} weight={700} fill={C.amber}>JS</Txt>
      <Txt x={195} y={216} size={11} fill={C.slate}>Layout • colours • buttons • forms</Txt>
      <Txt x={195} y={232} size={11} fill={C.slate}>animations • what you interact with</Txt>

      <Box x={420} y={62} w={290} h={200} fill={C.violetSoft} stroke={C.violet} rx={14} />
      <Txt x={565} y={92} size={15} weight={700} fill={C.violet}>BACKEND</Txt>
      <Txt x={565} y={110} size={11.5} fill={C.slate}>Behind-the-scenes logic</Txt>
      <Txt x={565} y={124} size={11.5} fill={C.slate}>Runs on a server</Txt>
      <Box x={450} y={142} w={104} h={40} fill={C.white} stroke={C.violet} rx={8} />
      <Txt x={502} y={166} size={11.5} weight={700} fill={C.violet}>Server code</Txt>
      <Box x={566} y={142} w={124} h={40} fill={C.white} stroke={C.violet} rx={8} />
      <Txt x={628} y={166} size={11.5} weight={700} fill={C.violet}>Database</Txt>
      <Txt x={565} y={216} size={11} fill={C.slate}>Login • saving data • payments</Txt>
      <Txt x={565} y={232} size={11} fill={C.slate}>search results • security</Txt>

      <Arrow x1={344} y1={162} x2={416} y2={162} color={C.green} width={2.5} />
      <Arrow x1={416} y1={186} x2={344} y2={186} color={C.electric} width={2.5} />
      <Box x={330} y={148} w={100} h={26} fill={C.white} stroke={C.green} rx={13} />
      <Txt x={380} y={165} size={10.5} weight={700} fill={C.green}>HTTP</Txt>
      <Txt x={380} y={200} size={10} fill={C.slate}>requests &amp; responses</Txt>
      <Txt x={380} y={214} size={10} fill={C.slate}>over the internet</Txt>

      <PersonIcon x={195} y={286} s={0.8} />
      <Txt x={215} y={290} size={10.5} fill={C.slate} anchor="start">user</Txt>
      <Txt x={380} y={288} size={11} fill={C.slate} italic>This course focuses on the frontend first.</Txt>
    </svg>
  );
}

/** HTTP request/response with status codes */
export function HttpBasicsDiagram(_: DiagramProps) {
  const codes: [string, string, string][] = [
    ["200", "OK — success", C.green],
    ["404", "Not found", C.amber],
    ["500", "Server error", C.red],
  ];
  return (
    <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="HTTP request and response cycle with common status codes">
      <Defs />
      <Box x={50} y={60} w={180} h={170} fill={C.electricSoft} stroke={C.electric} rx={12} />
      <ScreenIcon x={118} y={84} />
      <Txt x={140} y={158} size={13} weight={700}>Browser</Txt>
      <Txt x={140} y={176} size={11} fill={C.slate}>(the client)</Txt>

      <Box x={530} y={60} w={180} h={170} fill={C.slateSoft} stroke={C.navySoft} rx={12} />
      <ServerIcon x={596} y={80} />
      <Txt x={620} y={158} size={13} weight={700}>Web server</Txt>
      <Txt x={620} y={176} size={11} fill={C.slate}>(the host)</Txt>

      <Arrow x1={234} y1={104} x2={526} y2={104} color={C.electric} width={2.5} />
      <Box x={300} y={88} w={160} h={32} fill={C.white} stroke={C.electric} rx={16} />
      <Txt x={380} y={108} size={11.5} weight={700} fill={C.electric}>GET /index.html</Txt>
      <Txt x={380} y={80} size={10.5} fill={C.slate}>REQUEST — &quot;please send me this page&quot;</Txt>

      <Arrow x1={526} y1={186} x2={234} y2={186} color={C.green} width={2.5} />
      <Box x={300} y={170} w={160} h={32} fill={C.white} stroke={C.green} rx={16} />
      <Txt x={380} y={190} size={11.5} weight={700} fill={C.green}>200 OK + files</Txt>
      <Txt x={380} y={226} size={10.5} fill={C.slate}>RESPONSE — page + images + CSS + JS</Txt>

      <Txt x={70} y={252} size={11} weight={700} anchor="start">Status codes to know:</Txt>
      {codes.map(([code, meaning, color], i) => {
        const x = 70 + i * 220;
        return (
          <g key={code}>
            <Box x={x} y={262} w={200} h={26} fill={C.white} stroke={color} rx={13} />
            <Txt x={x + 28} y={279} size={11.5} weight={700} fill={color}>{code}</Txt>
            <Txt x={x + 118} y={279} size={10.5} fill={C.slate}>{meaning}</Txt>
          </g>
        );
      })}
    </svg>
  );
}

/** DNS resolution flow */
export function DnsFlowDiagram(_: DiagramProps) {
  return (
    <svg viewBox="0 0 760 230" className="w-full h-auto" role="img" aria-label="DNS converts a domain name into an IP address, like a phone book">
      <Defs />
      <Box x={30} y={70} w={140} h={90} fill={C.electricSoft} stroke={C.electric} rx={12} />
      <Txt x={100} y={106} size={12.5} weight={700}>You type</Txt>
      <Txt x={100} y={126} size={12} weight={700} fill={C.electric}>dsvv.ac.in</Txt>

      <Arrow x1={172} y1={115} x2={216} y2={115} color={C.slate} label="1" />

      <Box x={220} y={58} w={170} h={114} fill={C.amberSoft} stroke={C.amber} rx={12} />
      <Txt x={305} y={88} size={13} weight={700} fill={C.amber}>DNS SERVER</Txt>
      <Txt x={305} y={108} size={11} fill={C.slate}>The internet&apos;s</Txt>
      <Txt x={305} y={122} size={11} fill={C.slate}>&quot;phone book&quot;</Txt>
      <Txt x={305} y={146} size={11.5} weight={700}>name → IP number</Txt>

      <Arrow x1={392} y1={115} x2={436} y2={115} color={C.slate} label="2" />

      <Box x={440} y={70} w={140} h={90} fill={C.violetSoft} stroke={C.violet} rx={12} />
      <Txt x={510} y={106} size={12.5} weight={700}>IP address</Txt>
      <Txt x={510} y={126} size={11.5} fill={C.violet} weight={600}>103.21.244.17</Txt>

      <Arrow x1={582} y1={115} x2={626} y2={115} color={C.slate} label="3" />

      <Box x={630} y={70} w={110} h={90} fill={C.greenSoft} stroke={C.green} rx={12} />
      <Txt x={685} y={106} size={12} weight={700}>Web server</Txt>
      <Txt x={685} y={126} size={11} fill={C.slate}>sends the site</Txt>

      <Box x={120} y={176} w={520} h={38} fill={C.slateSoft} stroke={C.border} rx={8} />
      <Txt x={380} y={192} size={11} fill={C.slate}>DNS happens before every website visit —</Txt>
      <Txt x={380} y={206} size={11} fill={C.slate}>computers connect using numbers, humans remember names.</Txt>
    </svg>
  );
}
