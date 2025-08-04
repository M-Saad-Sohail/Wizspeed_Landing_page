import React from 'react'
import { BsArrowRight } from 'react-icons/bs'

const ProjectCard = ({ project }) => {
    return (
        <div className="project-card lg:h-[600px] min-w-[400px] max-w-[400px]">
            <h3>{project.category}</h3>
            <div className="project-details">
                <div>
                    <h4>{project.title}</h4>
                    {
                        project?.description &&
                        <p>{project.description}</p>
                    }
                </div>
                <span className='arrow-project'>
                    <BsArrowRight />
                </span>
            </div>
            <div className="project-image">
                <img src={project.image} alt={project.title} className='rounded-lg md:h-[260px] w-full h-full object-cover object-top ' />
            </div>
        </div>
    )
}

export default ProjectCard