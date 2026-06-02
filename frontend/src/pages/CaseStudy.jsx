export default function CaseStudy() {
  const Section = ({ title, children }) => (
    <div className="mb-6">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">{title}</h3>
      {children}
    </div>
  )

  return (
    <div className="max-w-2xl">
      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Case Study: Prior Authorization Agent</h2>

        <Section title="Why this problem?">
          <p className="text-sm text-gray-700 leading-relaxed">
            Prior Authorization is one of the most broken workflows in healthcare. Clinics spend 14+
            hours per physician per week on PA requests — most of which follow deterministic, rule-based
            logic that shouldn't require human judgment at all. A 2023 AMA survey found 94% of physicians
            say PA delays care, and 33% have had a patient experience a serious adverse event because of
            PA wait times. The problem is universal, daily, and directly harms patients.
          </p>
        </Section>

        <Section title="Who is the user?">
          <p className="text-sm text-gray-700 leading-relaxed">
            Medical office coordinators and MAs who process 10–30 PA requests daily. They're not
            clinicians — they navigate payer portals, fax forms, and call insurance lines instead of
            helping patients. They need a tool that handles the rote work and surfaces only what
            genuinely needs a human eye.
          </p>
        </Section>

        <Section title="Architecture">
          {[
            ['1. Intake parsing', 'Extracts medication, diagnosis, and clinical context from free-text notes.'],
            ['2. Policy lookup', 'Matches drug + payer to a policy ruleset: step therapy, quantity limits, diagnosis requirements.'],
            ['3. Criteria evaluation', 'Autonomously checks each PA criterion against chart data. Marks each as met, unmet, or indeterminate.'],
            ['4. Decision routing', 'Auto-approves (all criteria met), escalates (ambiguous or requires physician), or denies (clearly not met).'],
            ['5. Escalation handoff', 'Generates a structured note for the physician: what\'s missing, what question needs answering.'],
          ].map(([title, desc]) => (
            <div key={title} className="flex gap-3 py-2.5 border-b border-gray-100 last:border-0">
              <span className="text-sm font-medium text-gray-900 min-w-[160px]">{title}</span>
              <span className="text-sm text-gray-600">{desc}</span>
            </div>
          ))}
        </Section>

        <Section title="Escalation logic">
          <p className="text-sm text-gray-700 leading-relaxed">
            The agent escalates when: (a) clinical criteria require physician attestation, (b) chart
            notes are ambiguous or incomplete, (c) the case is an exception to standard policy, or
            (d) the payer requires peer-to-peer review. It never auto-approves in these cases.
          </p>
        </Section>

        <Section title="What I learned">
          <p className="text-sm text-gray-700 leading-relaxed">
            The 80% automation target is achievable for straightforward cases. The hard 20% involves
            clinical edge cases, appeals, and payers who change policies without notice. The agent's
            real value isn't just speed — it's that even escalated cases are faster because all the
            groundwork is done before a human ever touches it.
          </p>
        </Section>
      </div>
    </div>
  )
}
