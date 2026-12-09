import React from 'react'
import Hero from '../components/Hero'
import LocationPreview from '../components/LocationPreview'
import TazProgramAndAdmission from '../components/TazProgramAndAdmission'
import CourseCadetFeature from '../components/CourseCadetFeature'
import FeaturesGrid from '../components/FeaturesGrid'
import WhyChooseTaz from '../components/WhyChooseTaz'
import HowTazWorks from '../components/HowTazWorks'
import StudentFeedbackMarquee from '../components/StudentFeedbackMarquee'
import CtaWithBannerImage from '../components/CtaWithBannerImage'
import ShortAbout from '../components/FounderShortSection'

const Home = () => {
  return (
    <div>
        <Hero/>
        <FeaturesGrid/>
        <HowTazWorks/>
        <WhyChooseTaz/>
        <CourseCadetFeature/>
        <TazProgramAndAdmission/>
        <ShortAbout/>
        <StudentFeedbackMarquee/>
        <LocationPreview/>
        <CtaWithBannerImage/>
    </div>
  )
}

export default Home