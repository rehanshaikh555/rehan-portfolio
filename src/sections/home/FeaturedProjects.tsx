"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { featuredProjects } from "@/data/featured-projects";
import { useMotionPreferences } from "@/components/animations/MotionProvider";
import {
  textContainerVariants,
  textRevealVariants,
} from "@/components/animations/text-motion";

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.12 });
  const { reducedMotion, preferencesReady } = useMotionPreferences();
  const canAnimate = preferencesReady && !reducedMotion;

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="home-projects section-spacing"
    >
      <motion.div
        className="container-main"
        initial={false}
        animate={!canAnimate || isInView ? "visible" : "hidden"}
        variants={textContainerVariants}
      >
        <motion.div
          className="home-section-heading"
          variants={textContainerVariants}
        >
          <motion.div variants={textContainerVariants}>
            <motion.p className="home-kicker" variants={textRevealVariants}>
              02 / SELECTED WORK
            </motion.p>

            <motion.h2 className="home-heading" variants={textRevealVariants}>
              Built through
              <br />
              <span>experimentation.</span>
            </motion.h2>
          </motion.div>

          <motion.div variants={textRevealVariants}>
            <Link className="home-text-link" href="/projects">
              VIEW PROJECT ARCHIVE <span aria-hidden="true">↗</span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="home-project-list"
          variants={textContainerVariants}
        >
          {featuredProjects.map((project) => (
            <motion.article
              className="home-project"
              key={project.slug}
              variants={textContainerVariants}
            >
              <motion.span
                className="home-project__number"
                variants={textRevealVariants}
              >
                {project.number}
              </motion.span>

              <motion.div
                className="home-project__main"
                variants={textContainerVariants}
              >
                <motion.p
                  className="home-kicker"
                  variants={textRevealVariants}
                >
                  {project.category}
                </motion.p>

                <motion.h3 variants={textRevealVariants}>
                  {project.name}
                </motion.h3>

                <motion.p
                  className="home-project__description"
                  variants={textRevealVariants}
                >
                  {project.description}
                </motion.p>

                <motion.div
                  className="home-project__technologies"
                  variants={textContainerVariants}
                >
                  {project.technologies.map((technology) => (
                    <motion.span key={technology} variants={textRevealVariants}>
                      {technology}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div
                className="home-project__aside"
                variants={textRevealVariants}
              >
                <span className="home-project__status">{project.status}</span>
                <Link
                  href={`/projects#${project.slug}`}
                  aria-label={`Explore ${project.name}`}
                  className="home-project__arrow"
                >
                  ↗
                </Link>
              </motion.div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
