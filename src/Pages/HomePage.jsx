import React from 'react'
import TopCompany from "../Components/TopCompany"
import Feature from "../Components/Feature"
import Build from "../Components/Bulid"
import Hireblock from '../Components/Hireblock'
import GraduateBanner from '../Components/Banner'
import JobBlog from '../Components/JobBlog'
const HomePage = () => {
    return (
        <div>
            
            <TopCompany />
           
            <Feature />
            <Hireblock/>
            <GraduateBanner />
            <JobBlog/>

        </div>
    )
}

export default HomePage
