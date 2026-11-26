import Link from "next/link";
import styles from "./privacy.module.css";

export const metadata = {
  title: "Privacy Policy | CatQuest",
  description:
    "Learn how CatQuest handles account details, cat sightings, photos, and location information.",
};

export default function CatQuestPrivacyPage() {
  return (
    <main className={styles.page}>
      <header className={styles.nav}>
        <Link href="/projects/catquest" className={styles.backLink}>
          <span aria-hidden="true">←</span> Back to CatQuest
        </Link>
        <span className={styles.brand}>CATQUEST <span aria-hidden="true">✳</span></span>
      </header>

      <article className={styles.article}>
        <p className={styles.eyebrow}><span /> YOUR INFORMATION, EXPLAINED</p>
        <h1>Privacy <em>policy.</em></h1>
        <p className={styles.updated}>Last updated: November 26, 2026</p>
        <p className={styles.intro}>
          CatQuest helps people discover and share real-world cat sightings. This
          policy explains what information may be handled when you use the app,
          how it is used, and the choices available to you.
        </p>

        <section>
          <h2>Information you provide</h2>
          <p>
            Depending on the features you use, CatQuest may collect account
            details such as your name, email address, and user identifier; cat
            sighting details such as nicknames, descriptions, photos, and the
            date of a sighting; and information you add to your collection or
            profile.
          </p>
        </section>

        <section>
          <h2>Photos and location</h2>
          <p>
            If you submit a sighting, the photo you choose and the details you
            enter may be stored and shown to other CatQuest users as part of the
            shared map or community features. CatQuest may use location
            information you attach to a sighting to place it on the map. If the
            app requests device location access, you can manage that permission
            in your device settings. You can also choose not to provide a
            location, though some map features may then be limited.
          </p>
          <p>
            Please avoid including your home address, private contact details,
            or identifiable people in public sightings. Only share photos and
            location details you are comfortable making visible to the CatQuest
            community.
          </p>
        </section>

        <section>
          <h2>How information is used</h2>
          <p>Information may be used to:</p>
          <ul>
            <li>Provide accounts, collections, maps, and community features.</li>
            <li>Display and organize the sightings you and other users share.</li>
            <li>Maintain, troubleshoot, and improve CatQuest.</li>
            <li>Protect the service and respond to support requests.</li>
          </ul>
        </section>

        <section>
          <h2>Service providers</h2>
          <p>
            CatQuest uses Firebase services to support app infrastructure and
            data storage. Information handled by those services is subject to
            their applicable terms and privacy information. We do not sell your
            personal information. Information may be disclosed when required by
            law or when reasonably necessary to protect users and the service.
          </p>
        </section>

        <section>
          <h2>Sharing and public content</h2>
          <p>
            CatQuest is designed around community sightings. Details you submit
            for a shared map or community feature may be visible to other users.
            Account or private collection details that are not submitted for
            sharing are not intended to appear as public sightings. Please
            consider this before posting.
          </p>
        </section>

        <section>
          <h2>Retention and deletion</h2>
          <p>
            Information is kept for as long as needed to provide the service,
            meet legal obligations, resolve disputes, and enforce our terms.
            You may request access to, correction of, or deletion of information
            associated with your account by contacting us. Some information may
            need to be retained where the law requires it or for legitimate
            service and safety purposes.
          </p>
        </section>

        <section>
          <h2>Children’s privacy</h2>
          <p>
            CatQuest is not intended for children under 13, and we do not
            knowingly collect personal information from children under 13. If
            you believe a child has provided personal information, contact us so
            we can review and address the request.
          </p>
        </section>

        <section>
          <h2>Security and changes</h2>
          <p>
            We use reasonable measures to protect information, but no online
            service can guarantee absolute security. We may update this policy
            as CatQuest changes. The latest version will be posted here with its
            updated date.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p>
            For privacy questions or requests, contact the CatQuest developer at
            <a href="mailto:privacy@catquest.app"> privacy@catquest.app</a>.
          </p>
        </section>

        <aside className={styles.note}>
          <span aria-hidden="true">♡</span>
          <p>Thanks for helping make CatQuest a thoughtful place to share the cats we meet.</p>
        </aside>
      </article>

      <footer className={styles.footer}>
        <Link href="/projects/catquest">← Return to CatQuest</Link>
        <span>Made for the curious, and the cats they meet.</span>
      </footer>
    </main>
  );
}
