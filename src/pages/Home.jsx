import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Crosshair, ScanLine, Workflow } from 'lucide-react'
import VideoPlayer from '../components/ui/VideoPlayer'
import HeroVideo from '../components/ui/HeroVideo'
import usePageTitle from '../hooks/usePageTitle'
import deploymentFilm from '../assets/video_no_subtitles_no_opening_caption.mp4'
import conceptFilm from '../assets/285fb4df54d598223873affa55f96ab1_raw.mp4'
import deploymentPoster from '../assets/images/warehouse-poster.jpg'
import conceptPoster from '../assets/images/concept-poster.jpg'

const SpatialDiagram = () => (
  <div className="spatial-diagram" role="img" aria-label="Conceptual geometry diagram: camera observations are grounded in a robot coordinate frame before execution.">
    <div className="diagram-label"><span className="status-dot" /> SPATIAL GROUNDING <span>CONCEPT</span></div>
    <svg viewBox="0 0 600 390" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="plane" x1="150" y1="120" x2="470" y2="340" gradientUnits="userSpaceOnUse"><stop stopColor="#63bdff" stopOpacity=".13" /><stop offset="1" stopColor="#63bdff" stopOpacity="0" /></linearGradient>
        <linearGradient id="beam" x1="306" y1="65" x2="300" y2="270" gradientUnits="userSpaceOnUse"><stop stopColor="#60baff" stopOpacity=".3" /><stop offset="1" stopColor="#60baff" stopOpacity="0" /></linearGradient>
      </defs>
      <g stroke="#33506b" strokeWidth=".7">
        <path d="M75 255L297 132L537 262L317 385Z" fill="url(#plane)" />
        <path d="M119 230L362 360M164 205L406 335M208 181L450 311M253 156L494 287M121 280L342 157M170 306L391 183M219 332L440 209M268 358L489 235" />
      </g>
      <path d="M300 63L182 258L415 258Z" fill="url(#beam)" />
      <path d="M300 63L182 258M300 63L415 258" stroke="#65b7fa" strokeOpacity=".5" strokeDasharray="4 6" />
      <g stroke="#78bdff" strokeWidth="1.3">
        <path d="M242 226L298 194L358 227L301 260Z" fill="#142c40" />
        <path d="M242 226V278L301 311L358 278V227M301 260V311" />
        <path d="M242 278L298 246L358 278M298 194V246" strokeDasharray="3 5" opacity=".4" />
      </g>
      <path d="M282 63H318M300 45V81" stroke="#c5e5ff" />
      <circle cx="300" cy="63" r="20" stroke="#78bdff" strokeOpacity=".4" />
      <circle cx="301" cy="226" r="6" fill="#a2d5ff" />
      <circle className="target-ring" cx="301" cy="226" r="20" stroke="#78bdff" strokeOpacity=".6" />
      <path d="M279 226H262M323 226H340M301 204V187M301 248V265" stroke="#9fd2ff" />
      <path d="M301 226L443 163H518" stroke="#8fcaff" strokeOpacity=".65" />
      <path d="M126 321L126 270M126 321L168 345M126 321L85 344" stroke="#7c98b3" />
      <g fill="#8aa4bb" fontFamily="monospace" fontSize="13" letterSpacing="1"><text x="123" y="259">Z</text><text x="174" y="354">X</text><text x="69" y="354">Y</text><text x="335" y="61">CAMERA INPUT</text><text x="444" y="150">3D TARGET</text><text x="385" y="345">ROBOT FRAME</text></g>
    </svg>
    <div className="diagram-footer"><span>DEPTH + CALIBRATION</span><span>GROUNDED ACTION <ArrowUpRight size={12} /></span></div>
  </div>
)

const Home = () => {
  usePageTitle()
  return (
    <>
      <div className="home-opening">

        <section className="hero" aria-labelledby="hero-title">
          <HeroVideo src={deploymentFilm} poster={deploymentPoster} />
          <div className="container hero-content">
          <div className="eyebrow"><span className="status-dot" /> OUT-OF-THE-BOX ROBOTICS</div>
          <h1 id="hero-title">Ready to work.<br /><span>Built to evolve.</span></h1>
          <p className="hero-description">Out-of-the-box robot hardware. An intelligent API. Self-evolving agents for warehouse workflows.</p>
          <div className="hero-actions"><Link to="/contact" className="button button-dark">Discuss a pilot <ArrowUpRight size={17} /></Link><a href="#demonstration" className="button button-quiet">See EZRobot in action <ArrowDownRight size={18} /></a></div>
          </div>
          <div className="container hero-pillars" aria-label="EZRobot product principles">
            <a href="#delivery"><span>01</span> Out of the box <ArrowDownRight size={18} /></a>
            <a href="#self-evolving"><span>02</span> Self-evolving <ArrowDownRight size={18} /></a>
            <a href="#delivery"><span>03</span> Hardware + API <ArrowDownRight size={18} /></a>
          </div>
        </section>

        <section id="demonstration" className="container demonstration" aria-label="EZRobot demonstration films">
          <div className="films-intro"><span className="eyebrow">[ EZROBOT IN ACTION ]</span><h2>See the work.<br /><span>Imagine what’s next.</span></h2><p>Real-world execution today.<br />A vision for intelligence that evolves.</p></div>
          <div className="video-grid">
            <article className="video-panel video-panel-primary">
              <div className="video-panel-heading"><span><i /> 01 / FIELD DEMONSTRATION</span><span>00:34</span></div>
              <VideoPlayer src={deploymentFilm} poster={deploymentPoster} title="Inside the warehouse" duration="00:34" />
              <div className="video-panel-caption"><div><h2>Physical work, in motion.</h2><p>On-site footage of robotic package handling.</p></div><ArrowUpRight size={20} aria-hidden="true" /></div>
            </article>
            <article className="video-panel video-panel-concept">
              <div className="video-panel-heading"><span><i /> 02 / CONCEPT FILM</span><span>00:41</span></div>
              <VideoPlayer src={conceptFilm} poster={conceptPoster} title="The self-evolving vision" duration="00:41" />
              <div className="video-panel-caption"><div><h2>Self-evolving intelligence.</h2><p>A concept film about learning through deployment.</p></div><ArrowUpRight size={20} aria-hidden="true" /></div>
            </article>
          </div>
          <div className="video-context"><p>One real workflow. A longer-term direction.</p><details><summary>About these films</summary><p>The warehouse film is edited on-site footage. The concept film is illustrative: its day labels and percentages are not measured pilot results. Cross-deployment skill sharing is a future direction.</p></details></div>
        </section>
      </div>

      <section className="customer-quote" aria-labelledby="customer-quote-label">
        <div className="container">
          <div className="section-topline"><span id="customer-quote-label">IN PRODUCTION</span><span>CUSTOMER STORY</span></div>
          <figure>
            <blockquote><p>“At Sunward Logistics, EZRobot runs nights and weekends, covering <strong>120+ hours of work a week</strong>, the same as three full-time staff. It costs less than one of those roles, so it <strong>paid for itself from day one</strong>.”</p></blockquote>
            <figcaption><span className="status-dot" /><span>General Manager, <a href="https://www.sunward-usa.com/" target="_blank" rel="noopener noreferrer">Sunward Logistics<ArrowUpRight size={15} aria-hidden="true" /></a></span></figcaption>
          </figure>
        </div>
      </section>

      <section id="delivery" className="delivery-section" aria-labelledby="delivery-title">
        <div className="container">
          <div className="section-topline"><span>01 / HARDWARE + API</span><span>ONE INTEGRATED OFFERING</span></div>
          <div className="delivery-intro"><h2 id="delivery-title">Out of the box.<br /><span>Into your workflow.</span></h2><p>EZRobot brings the robot and its intelligence together. Start with a supported hardware setup, connect through the API, and put the agent to work on your task.</p></div>
          <div className="delivery-grid">
            <article><div className="delivery-label"><span>HARDWARE</span><span>01</span></div><h3>The physical system.</h3><p>Purchase or lease supported robot hardware, with installation and support scoped to your environment.</p><ul><li>Robot hardware and sensing setup</li><li>Site configuration and calibration</li><li>A defined workflow to get started</li></ul><span className="delivery-model">Hardware purchase or lease</span></article>
            <article><div className="delivery-label"><span>API + AGENT PLATFORM</span><span>02</span></div><h3>The intelligence, connected.</h3><p>Connect your workflow through the API. The agent handles task reasoning, grounded execution and outcome verification.</p><ul><li>API access for workflow integration</li><li>Agent execution and monitoring</li><li>Validated improvements and skill management</li></ul><span className="delivery-model">Ongoing API + agent subscription</span></article>
          </div>
          <p className="delivery-note">Out-of-the-box capability for supported setups. We agree on the task, hardware compatibility and site requirements when scoping your deployment.</p>
        </div>
      </section>

      <section id="platform" className="container platform-section" aria-labelledby="platform-title">
        <div className="section-topline"><span>02 / GEOMETRY-GROUNDED INTELLIGENCE</span><span>REASONING MEETS EXECUTION</span></div>
        <div className="platform-grid">
          <div className="platform-copy"><h2 id="platform-title">Reason about the task.<br /><span>Act in the world.</span></h2><p className="body-large">The agent plans. Spatial tools locate. The robot executes and checks the result.</p>
            <div className="platform-flow">
              {[
                [ScanLine, 'Perceive & plan', 'Interpret the instruction and camera view. Break the task into steps.'],
                [Crosshair, 'Ground & execute', 'Turn image locations into 3D targets using depth and calibration.'],
                [Workflow, 'Verify & recover', 'Check the outcome, then retry or escalate when needed.'],
              ].map(([Icon, title, description], index) => <div className="flow-step" key={title}><div className="flow-icon"><Icon size={20} strokeWidth={1.3} /></div><div><h3>{title}</h3><p>{description}</p></div><span className="step-number">0{index + 1}</span></div>)}
            </div>
          </div>
          <SpatialDiagram />
        </div>
        <div className="platform-footnote"><span className="status-dot" /><p>Modular interfaces connect agent reasoning with supported robot hardware.</p></div>
      </section>

      <section id="self-evolving" className="experience-section" aria-labelledby="evolving-title">
        <div className="container">
          <div className="section-topline"><span>03 / SELF-EVOLVING AGENTS</span><span>OPERATING EXPERIENCE BECOMES CAPABILITY</span></div>
          <div className="evolving-intro"><h2 id="evolving-title">Self-evolving.<br /><span>Grounded in experience.</span></h2><p>Successful runs become reusable skills. Failures guide changes to planning, tool use and recovery. Improvements are tested before they are retained.</p></div>
          <ol className="evolution-loop">
            <li><span>01 / OPERATE</span><h3>Run the workflow</h3><p>Plan, act and verify the outcome in the real environment.</p><ArrowRight size={22} aria-hidden="true" /></li>
            <li><span>02 / OBSERVE</span><h3>Learn from outcomes</h3><p>Capture successes, failures and human interventions.</p><ArrowRight size={22} aria-hidden="true" /></li>
            <li><span>03 / IMPROVE</span><h3>Build reusable skills</h3><p>Retain successful traces and explore better responses to failures.</p><ArrowRight size={22} aria-hidden="true" /></li>
            <li><span>04 / VALIDATE</span><h3>Test. Retain. Repeat.</h3><p>Evaluate candidate changes before putting improvements back to work.</p></li>
          </ol>
          <div className="evolution-return"><Workflow size={20} /><p>Validated skills and agent updates feed the next run.</p></div>
        </div>
      </section>

      <section className="container pilot-section" aria-labelledby="process-title">
        <div className="section-topline"><span>04 / START A PILOT</span><span>ONE WORKFLOW. A CLEAR OUTCOME.</span></div>
        <div className="pilot-heading"><h2 id="process-title">Your environment.<br /><span>Our next challenge.</span></h2><p>Start with a focused task. We’ll scope the hardware, API integration and success criteria together.</p></div>
        <ol className="process-list">
          <li><span>01</span><div><h3>Define the task</h3><p>Choose the workflow and agree on success criteria.</p></div><ArrowRight size={18} aria-hidden="true" /></li>
          <li><span>02</span><div><h3>Match the setup</h3><p>Configure the hardware and connect your workflow through the API.</p></div><ArrowRight size={18} aria-hidden="true" /></li>
          <li><span>03</span><div><h3>Run & evaluate</h3><p>Measure success, cycle time and human interventions.</p></div><ArrowUpRight size={18} aria-hidden="true" /></li>
        </ol>
        <div className="pilot-cta"><Link to="/contact" className="button button-dark">Discuss a pilot <ArrowUpRight size={18} /></Link><span>Let’s put intelligence to work.</span></div>
      </section>
    </>
  )
}

export default Home
