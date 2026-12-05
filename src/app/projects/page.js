"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
} from "firebase/firestore";
import { db } from "@/firebase/firebaseConfig";
import styles from "./projects.module.css";

const featuredProjects = [
  {
    id: "catquest",
    name: "CatQuest",
    description:
      "Discover neighborhood cats, save each encounter to your collection, and explore sightings shared by the community.",
    logo: "https://ik.imgkit.net/dsnojmqf9/Whisker%20Wayfinder%20Cat%20Pin.png",
    detailPage: "/projects/catquest",
  },
];

const kinoraProject = {
  name: "KINORA",
  description:
    "KINORA adalah media berita digital Indonesia untuk generasi modern yang ingin selalu mengikuti perkembangan terkini melalui informasi yang cepat, mudah dipahami, relevan, dan terpercaya.",
  logo: "https://ik.imagekit.io/dsnojmqf9/KINORA%20Playmark%20Logo.png?updatedAt=1794119957261",
  url: "https://kinora.web.id/",
  slug: "kinora",
};

const arcaniumProject = {
  name: "Arcanium",
  description:
    "An AI-powered Tarot reading platform for self-discovery and reflection. Explore 78 Tarot cards, get personalized AI interpretations, and document your journey in a personal Tarot journal.",
  logo: "https://ik.imagekit.io/dsnojmqf9/Mystical%20Golden%20A%20Icon.png?updatedAt=1796115086479",
  url: "https://arcanum-fbc53.web.app/",
  slug: "arcanium",
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let isActive = true;

    async function loadProjects() {
      try {
        const kinoraRef = doc(db, "project", "kinora");
        const kinoraSnapshot = await getDoc(kinoraRef);

        if (!kinoraSnapshot.exists()) {
          await setDoc(kinoraRef, {
            ...kinoraProject,
            createdAt: new Date(),
          });
        }

        const arcaniumRef = doc(db, "project", "arcanium");
        const arcaniumSnapshot = await getDoc(arcaniumRef);

        if (!arcaniumSnapshot.exists()) {
          await setDoc(arcaniumRef, {
            ...arcaniumProject,
            createdAt: new Date(),
          });
        }

        const projectQuery = query(
          collection(db, "project"),
          orderBy("createdAt", "desc"),
        );
        const snapshot = await getDocs(projectQuery);

        if (isActive) {
          const savedProjects = snapshot.docs.map((document) => ({
              id: document.id,
              ...document.data(),
            }));
          const savedCatQuest = savedProjects.some(
            (project) => project.id === "catquest" || project.slug === "catquest",
          );
          setProjects(
            savedCatQuest
              ? savedProjects
              : [...featuredProjects, ...savedProjects],
          );
          setStatus("success");
        }
      } catch (error) {
        console.error("Failed to load projects from Firestore:", error);
        if (isActive) {
          setStatus("error");
        }
      }
    }

    loadProjects();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <main className={styles.page}>
      <div className={styles.glow} aria-hidden="true" />

      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          <span aria-hidden="true">&larr;</span> Back to portfolio
        </Link>

        <p className={styles.eyebrow}>SELECTED WORK</p>
        <h1>Applications I&apos;ve built.</h1>
        <p className={styles.intro}>
          A growing collection of digital products I&apos;ve designed and
          developed for real-world ideas and businesses.
        </p>
      </header>

      <section className={styles.content} aria-live="polite">
        {status === "loading" && (
          <div className={styles.grid} aria-label="Loading applications">
            <div className={`${styles.card} ${styles.skeleton}`}>
              <div className={styles.skeletonLogo} />
              <div className={styles.skeletonLine} />
              <div className={styles.skeletonText} />
              <div className={styles.skeletonTextShort} />
            </div>
          </div>
        )}

        {status === "error" && (
          <div className={styles.message}>
            <h2>Applications could not be loaded.</h2>
            <p>Please refresh the page or try again in a moment.</p>
          </div>
        )}

        {status === "success" && projects.length > 0 && (
          <div className={styles.grid}>
            {projects.map((project) => (
              <article className={styles.card} key={project.id}>
                <div className={styles.cardTop}>
                  <div className={styles.logoWrap}>
                    <img
                      src={project.logo}
                      alt={`${project.name} logo`}
                      className={styles.logo}
                    />
                  </div>
                  <span className={styles.number}>PROJECT / {project.id}</span>
                </div>

                <div className={styles.cardBody}>
                  <h2>{project.name}</h2>
                  <p>{project.description}</p>
                </div>

                {project.detailPage ? (
                  <Link href={project.detailPage} className={styles.visitLink}>
                    Visit website <span aria-hidden="true">↗</span>
                  </Link>
                ) : (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.visitLink}
                  >
                    Visit website <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
