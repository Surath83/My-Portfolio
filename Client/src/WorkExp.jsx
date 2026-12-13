import style from "./WorkExp.module.css";

export default function WorkExp() {
  return (
  <section className={style.workExp}>
    <ul className={style.timeline}>

      {/* GlobalLogic */}
      <li className={style.item}>
        <div className={style.header}>
          <b className={style.role}>Associate Analyst</b>
          <span className={style.type}>Full-time · Hybrid</span>
        </div>

        <div className={style.meta}>
          Hitachi Digital (Client: Google) · Gurugram, India · Oct 2026 – Present
        </div>

        <ul className={style.details}>
  <li>
    Evaluated 75+ daily cases across Google Search Result Page and Creator Profile with 98%+ policy adherence and a 99% fixation rate.
  </li>
  <li>
    Identified 30+ edge-case anomalies in authenticated and unauthenticated search feedback to improve accuracy.
  </li>
  <li>
    Reviewed Creator Profile in early evaluation, applying policy standards to a product with no established precedent.
  </li>
  <li>
    Used Google internal tools for case review and feedback reporting, adapting quickly to tool and guideline changes.
  </li>
  <li>
    Maintained quality under high-volume daily targets and tight client deadlines.
  </li>
</ul>
      </li>

      {/* Side.inc */}
      <li className={style.item}>
        <div className={style.header}>
          <b className={style.role}>Trainee Test Engineer</b>
          <span className={style.type}>Full-time · Onsite</span>
        </div>

        <div className={style.meta}>
          Side.inc (PTW) · Bengaluru, India · Jul 2026 – Sep 2026
        </div>

        <ul className={style.details}>
          <li>
            Performed functional, regression, smoke, and exploratory testing
            across multi-platform game builds.
          </li>
          <li>
            Reproduced, documented, and verified defects with clear steps,
            severity, and priority.
          </li>
          <li>
            Collaborated with QA leads and developers in an Agile environment
            to validate fixes and support releases.
          </li>
        </ul>
      </li>

{/* Foxconn */}
<li className={style.item}>
  <div className={style.header}>
    <b className={style.role}>Apprentice</b>
    <span className={style.type}>Government Apprenticeship</span>
  </div>

  <div className={style.meta}>
    Foxconn · Bengaluru, India 
  </div>

  <ul className={style.details}>
    <li>
      Selected for an apprenticeship opportunity under the
      Government of India's [NATS] programme.
    </li>
  </ul>
</li>
      {/* SuperMentr */}
      <li className={style.item}>
        <div className={style.header}>
          <b className={style.role}>Full Stack Developer Intern</b>
          <span className={style.type}>Remote</span>
        </div>

        <div className={style.meta}>
          SuperMentr · Bengaluru, India · Feb 2026 – May 2026
        </div>

        <ul className={style.details}>
          <li>
            Built a Socket.IO real-time messaging system, reducing message
            latency by approximately 40% over polling.
          </li>
          <li>
            Implemented MongoDB timestamp indexing for reliable message
            ordering across 4+ concurrent sessions.
          </li>
          <li>
            Integrated backend APIs with React while collaborating with a
            cross-functional team of 4.
          </li>
        </ul>
      </li>

      {/* YMCT */}
      <li className={style.item}>
        <div className={style.header}>
          <b className={style.role}>R&D Software Intern</b>
          <span className={style.type}>Hybrid</span>
        </div>

        <div className={style.meta}>
          YMCT · Bengaluru, India · Dec 2024 – Jun 2025
        </div>

        <ul className={style.details}>
          <li>
            Designed and benchmarked 5+ signal-processing algorithms using
            Python, NumPy, and SciPy.
          </li>
          <li>
            Optimized algorithm parameters across 20+ evaluation cycles,
            improving accuracy and performance by 10%.
          </li>
          <li>
            Documented experiments and benchmark results for reproducibility
            under an NDA-protected research pipeline.
          </li>
        </ul>
      </li>

    </ul>
  </section>
);
}