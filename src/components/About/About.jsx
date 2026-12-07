import React from 'react';
import {
    profile,
    aboutTitle,
    bio,
    specializations,
    specializationsTitle
} from '../../data/profile';
import './About.css';

/** Renderiza um parágrafo da bio, aplicando <strong> nos segmentos marcados. */
const BioParagraph = ({ segments }) => (
    <p>
        {segments.map((segment, index) =>
            segment.strong ? (
                <strong key={index}>{segment.text}</strong>
            ) : (
                <React.Fragment key={index}>{segment.text}</React.Fragment>
            )
        )}
    </p>
);

const About = () => (
    <section id="about" className="about text-white">
        <div className="container">
            <div className="section-title">
                <h2 className="text-white">Sobre</h2>
                <p className="text-white">Conheça mais sobre minha trajetória profissional</p>
            </div>

            <div className="row">
                <div className="col-lg-4" data-aos="fade-right">
                    <div className="profile-card text-center">
                        <img
                            src={profile.photo}
                            alt={profile.name}
                            className="img-fluid rounded-circle profile-img"
                            width="200"
                            height="200"
                            loading="lazy"
                            decoding="async"
                        />
                        <div className="profile-info mt-4">
                            <h4 className="text-white">{profile.name}</h4>
                            <p className="text-white">{profile.role}</p>

                            <div className="personal-info">
                                <div className="info-item">
                                    <i className="bx bx-map" aria-hidden="true"></i>
                                    <span>{profile.location}</span>
                                </div>
                                <div className="info-item">
                                    <i className="bx bx-envelope" aria-hidden="true"></i>
                                    <a href={`mailto:${profile.email}`}>
                                        {/* <wbr> dá o único ponto de quebra: se não couber,
                                            quebra depois do @ em vez de no meio da palavra. */}
                                        {profile.email.split('@')[0]}@
                                        <wbr />
                                        {profile.email.split('@')[1]}
                                    </a>
                                </div>
                                <div className="info-item">
                                    <i className="bx bx-cake" aria-hidden="true"></i>
                                    <span>{profile.age}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-8 pt-4 pt-lg-0 content" data-aos="fade-left">
                    <div className="about-content">
                        <h3 className="text-white mb-4">{aboutTitle}</h3>

                        <div className="bio-text">
                            {bio.map((segments, index) => (
                                <BioParagraph key={index} segments={segments} />
                            ))}
                        </div>

                        <div className="skills-highlight mt-4">
                            <h5 className="text-white mb-3">{specializationsTitle}</h5>
                            <div className="skills-tags">
                                {specializations.map((skill) => (
                                    <span key={skill} className="skill-tag">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default About;
