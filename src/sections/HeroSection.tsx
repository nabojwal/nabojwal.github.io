import { PROFILE } from '@/data/profile'
import portrait from '@/imports/2cd2911a-442d-474d-bc8e-336919e2d361.png'
import cv from '@/imports/CV_GE_Nabojwal.pdf'

export default function HeroSection() {
  return (
    <section id="home" className="introduction" aria-labelledby="name">
      <div className="profile">
        <div className="portrait">
          <img src={portrait} alt="Nabojwal Acharjee" width="1023" height="1537" fetchPriority="high" />
        </div>
        <div className="profile-information">
          <h1 id="name">{PROFILE.name}</h1>
          <p className="role">{PROFILE.title}</p>
          <p className="department">{PROFILE.department}</p>
          <p><a href="https://www.iitm.ac.in/" target="_blank" rel="noreferrer">{PROFILE.institution}</a></p>
          <p className="email">Email: <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></p>
          <ul className="profile-links" aria-label="Academic profiles and CV">
            <li><a href={PROFILE.scholar} target="_blank" rel="noreferrer">Google Scholar</a></li>
            <li><a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a></li>
            {/* <li><a href={cv} target="_blank" rel="noreferrer" aria-label="CV (PDF, opens in a new tab)">CV</a></li> */}
          </ul>
        </div>
      </div>
      <p className="biography">
        I am a PhD Research Fellow at <a href="https://www.iitm.ac.in/" target="_blank" rel="noreferrer">IIT Madras</a>, advised by{' '}
        <a href="https://sites.google.com/view/rupsa-bhattacharjee-phd" target="_blank" rel="noreferrer">Dr. Rupsa Bhattacharjee</a>.
        My research focuses on MRI reconstruction and scientific machine learning. Previously, at{' '}
        /* {/* <a href="https://www.tezu.ernet.in/" target="_blank" rel="noreferrer">Tezpur University</a>, I worked on manifold-guided attention for brain MRI classification and learning methods for physiological signals. */} */
      </p>
    </section>
  )
}
