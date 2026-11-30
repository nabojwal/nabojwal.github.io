export default function ResearchSection() {
  return (
    <section id="research" className="section" aria-labelledby="research-heading">
      <h2 id="research-heading" className="section-heading">Research</h2>
      <p>I study how learning-based MRI methods can account for differences in acquisition conditions. My current work explores neural operators for field translation and reconstruction, alongside quantitative analysis of musculoskeletal MRI.</p>
      <ul className="research-topics">
        <li><strong>Neural operators for MRI</strong> — field-conditioned learning for MRI field translation and super-resolution.</li>
        <li><strong>Quantitative knee MRI</strong> — tissue segmentation, anatomical surface reconstruction, and imaging biomarkers using the Osteoarthritis Initiative dataset.</li>
      </ul>
    </section>
  )
}
