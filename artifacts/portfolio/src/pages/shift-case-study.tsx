import { useEffect, type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowLeft, ArrowDown, ChevronRight, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ShiftFigure } from "./shift-figure";
import { story } from "./shift-copy";
import "./shift.css";

const researchBoard = "https://www.figma.com/board/6Lt6jxmT9NleeTPBMVZpdn?node-id=70-4136";
const chapters = [
  ["challenge", "Project objective"],
  ["research", "Research"],
  ["iterations", "Explorations"],
  ["solution", "Final design"],
  ["next", "What I’d test"],
] as const;

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return <section className="inspin-section" id={id} aria-labelledby={id + "-title"}>
    <div className="inspin-reading">
      <p className="inspin-kicker">{label}</p>
      <h2 id={id + "-title"}>{title}</h2>
    </div>
    {children}
  </section>;
}

function Copy({ children }: { children: ReactNode }) {
  return <div className="inspin-reading inspin-copy">{children}</div>;
}

const walkthrough = [
  { name: "detail", title: "A finding with a denominator", caption: "Finding detail keeps the count, its context and the path to the underlying evidence together.", body: "I put the denominator next to the headline and separated the observation from why it might matter. A reader can see how many sample respondents contributed to this finding before drawing a wider conclusion." },
  { name: "evidence", title: "How we got this", caption: "The evidence path goes from individual answers to issue labels, a grouped problem and the finding.", body: "The evidence view shows the steps between the raw answers and the report. It gives the analyst a way to see which labels were combined rather than taking the summary on trust." },
  { name: "answers", title: "The answers behind the grouping", caption: "The analyst can read the written responses in context and spot exceptions.", body: "This is where I would look for a quote that changes the interpretation or an answer that belongs elsewhere. In the design, AI can propose a grouping; the analyst can inspect and correct it." },
  { name: "takeaway", title: "A takeaway the team can discuss", caption: "The proposal is separate from the evidence, with alternatives to consider before committing.", body: "In the listings example, one proposal is to prompt for fields that matter for each type of work. More fields could make listings clearer for workers, but they could also make it harder for buyers to post a job. I kept that cost visible rather than presenting the proposal as an automatic next step." },
  { name: "share", title: "A report that carries its context", caption: "The shared view keeps the sample and review state visible for people who did not run the analysis.", body: "Someone reading the report later should be able to tell what the finding is based on and what has still to be checked. I kept that context in the shared view instead of passing along only the takeaway." },
];

export default function ShiftCaseStudy() {
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const title = document.title;
    document.title = "Shift | Product Design";
    return () => { document.title = title; };
  }, []);
  return <article className="inspin">
    <header className="inspin-hero">
      <div className="inspin-wrap">
        <Link href="/work" className="inspin-back"><ArrowLeft size={16} aria-hidden="true" /> All work</Link>
        <motion.div className="inspin-opening" initial={reducedMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .42, ease: [0.2, 0.7, 0.2, 1] }}>
          <p className="inspin-kicker">Independent project · 2026</p>
          <h1>Shift | Product Design</h1>
          <p className="inspin-deck">From survey responses to a finding you can defend</p>
          <p className="inspin-lede">{story.intro}</p>
          <dl className="inspin-meta">
            <div><dt>Role</dt><dd>Product Designer · Solo project</dd></div>
            <div><dt>Scope</dt><dd>Research, UX, UI and prototype</dd></div>
            <div><dt>Project status</dt><dd>Figma prototype · Synthetic data</dd></div>
          </dl>
        </motion.div>
        <ShiftFigure name="findings" title="Key findings in Shift" caption="The report opens with a short overview and ranked findings. All figures come from the synthetic survey. The confidence chips are illustrative, not validated scores." eager />
      </div>
    </header>

    <div className="inspin-wrap inspin-content">
      <nav className="inspin-chapters" aria-label="Case study chapters">
        <ArrowDown size={16} aria-hidden="true" />
        {chapters.map(([id, label]) => <a href={"#" + id} key={id}>{label}</a>)}
      </nav>

      <Section id="challenge" label="Project objective" title="Make a survey useful after the spreadsheet arrives">
        <Copy><p>{story.challenge}</p><p>{story.role}</p><p className="inspin-origin">{story.origin}</p></Copy>
      </Section>

      <Section id="research" label="Research and synthesis" title="I worked through the survey before designing the report">
        <Copy><p>{story.research}</p>
          <ol className="inspin-method-detail">
            <li><strong>Read each question on its own terms.</strong> I looked at distributions for ratings and structured questions. For written answers, I kept the response ID with each issue so I could return to the original wording.</li>
            <li><strong>Group related issues without losing the differences.</strong> AI helped with a first pass. I checked the groupings against the answers, kept distinct issues such as missing tools and unclear physical demands, then grouped them under incomplete job listings.</li>
            <li><strong>Count people, then check the context.</strong> An answer could earn several labels, but a respondent counted once toward a finding. I compared patterns by tenure and type of work without treating overlapping groups as proof of cause.</li>
          </ol>
          <p>{story.example}</p>
        </Copy>
        <div className="inspin-method" aria-label="Research synthesis from answers to findings">
          {[
            ["200", "Synthetic responses", "A 20-question survey with structured and written answers."],
            ["41", "Issue labels", "Recurring problems coded from written answers."],
            ["16 into 4", "Themes into families", "Related issues grouped without discarding the source answers."],
            ["61 of 200", "One worked finding", "Sample respondents describing missing information in job listings."],
          ].map(([value, name, desc]) => <div key={name}><p className="inspin-value">{value}</p><h3>{name}</h3><p>{desc}</p></div>)}
        </div>
        <div className="inspin-artifact"><ShiftFigure name="affinity" title="The FigJam affinity map" caption="Research artefact from the synthetic exercise. Each cluster retains the responses that informed it." /></div>
        <Copy>
          <details className="inspin-research-detail">
            <summary>See how one answer became part of a finding</summary>
            <p>In sample response R029, a job described as light retail work involved heavy lifting. I coded that as missing information about physical demands. It belonged with other listing gaps, such as missing tools or unclear arrival instructions, because they affected the same decision: whether to accept the job. The finding counted distinct people across those labels. One answer on its own would not justify the finding.</p>
            <p>That distinction shaped the interface. The report shows who and how many; the evidence view lets someone inspect the specific issue and return to the original answer. The takeaway proposes what to try, without turning it into a validated business result.</p>
          </details>
          <p>{story.insight}</p>
          <a className="inspin-board-link" href={researchBoard} target="_blank" rel="noopener noreferrer">
            Explore the Research Board <ExternalLink size={15} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
          </a>
        </Copy>
      </Section>

      <Section id="iterations" label="Explorations and trade-offs" title="Put the report first, with evidence close by">
        <Copy><h3>What should readers see first?</h3><p>{story.iter1}</p></Copy>
        <div className="inspin-decision-heading inspin-reading">
          <p className="inspin-kicker">Same task, two approaches</p>
          <h3>Find the listing issue and check what supports it</h3>
        </div>
        <div className="inspin-pair inspin-comparison-pair">
          <ShiftFigure name="first-summary" title="Before: the finding arrives after the checks" caption="The analyst reaches this list after several checks. Here, the earlier analysis grouped incomplete listings with a broader work-order mismatch." crop={[264,62,1151,575]} callouts={[[304,214,1095,132,1]]} />
          <ShiftFigure name="findings" title="After: the report opens with the finding" caption="1. The listing issue is visible in the first findings view. 2. The review counter tells readers that not every finding has been checked. Open the highlighted row to reach its evidence." crop={[0,60,1440,827]} callouts={[[286,478,1115,58,1],[12,780,225,97,2]]} />
        </div>
        <p className="inspin-reading inspin-comparison-note">The change was about reading order, not removing the checks. The early and final frames use different passes over the synthetic data, so the preview compares the interaction, not the numbers.</p>
        <Copy><h3>When should the product suggest an action?</h3><p>{story.iter2}</p></Copy>
      </Section>

      <Section id="solution" label="Final design" title="Follow one finding from the report to a decision">
        <Copy><p>The first screen gives teams a way into a large survey. From there I organised the experience around a sequence: read the finding, inspect its evidence and decide what deserves a place in the shared report. The same listings example follows each step below.</p></Copy>
        <Copy>
          <details className="inspin-research-detail inspin-ai">
            <summary>What AI suggests, and what the analyst controls</summary>
            <p>In the proposed workflow, AI would suggest issue labels, draft themes and summarise patterns. Counts would come from distinct response IDs, and comparisons would use defined groups. The analyst would check evidence, move misclassified answers and decide what to share. These are responsibilities shown in the prototype, not claims about a deployed model or calculation engine.</p>
          </details>
        </Copy>
        <div className="inspin-artifact"><ShiftFigure name="upload" title="Before the report: check the file" caption="The file check makes the sample size visible before analysis begins. Blank spreadsheet rows do not count as respondents." /></div>
        <ol className="inspin-path" aria-label="Final report flow">
          {["Finding", "Evidence", "Answers", "Takeaway", "Shared report"].map((step, i) => <li key={step}>{i > 0 && <ChevronRight size={14} aria-hidden="true" />}{step}</li>)}
        </ol>
        <div className="inspin-walk">
          {walkthrough.map(({ name, title, caption, body }) => <div className="inspin-step" key={name}>
            <Copy><h3>{title}</h3><p>{body}</p></Copy>
            <ShiftFigure name={name} title={title} caption={caption} />
          </div>)}
        </div>

        <Copy><h3>When the analysis needs a closer look</h3><p>Not every finding deserves the same attention. I used a problem map to show when issues occur and a comparison view to check whether a pattern also appears in other groups. Group overlap makes simple comparisons easy to overread, so I would treat a difference as a prompt to investigate, not as proof of a cause.</p></Copy>
        <div className="inspin-pair">
          <ShiftFigure name="map" title="Problem map" caption="Compare where issues appear across the work journey." />
          <ShiftFigure name="compare" title="Compare groups" caption="Look for differences before attributing a pattern to one group." />
        </div>
        <Copy><h3>Keep recovery in the workflow</h3><p>I let the analyst move an answer to a different issue when it has been grouped incorrectly. I also designed a recovery state for an unsupported file. A useful analysis tool needs to let someone question the result or recover from a mistake without starting the entire job again.</p></Copy>
        <div className="inspin-pair">
          <ShiftFigure name="review" title="Move an answer" caption="The analyst can move an answer that was grouped under the wrong issue. This shows where the correction happens, not a live analysis run." />
          <ShiftFigure name="wrong" title="Unsupported file" caption="The upload flow explains what went wrong and lets the analyst retry." />
        </div>
      </Section>

      <Section id="next" label="Outcomes and reflection" title="What the prototype shows, and what I’d test next">
        <Copy><p>{story.outcome}</p><p>{story.next}</p><p className="inspin-origin">The prototype screens are shown with the final project name. The original research board is unchanged.</p></Copy>
      </Section>
      <div className="inspin-end"><Link href="/work" className="inspin-back"><ArrowLeft size={16} aria-hidden="true" /> Back to all work</Link></div>
    </div>
  </article>;
}
