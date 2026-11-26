import Link from "next/link";
import styles from "./catquest.module.css";

const iconUrl =
  "https://ik.imgkit.net/dsnojmqf9/Whisker%20Wayfinder%20Cat%20Pin.png";
const qrCodeUrl =
  "https://ik.imagekit.io/dsnojmqf9/QR%20Code.png";
const downloadUrl =
  "https://drive.google.com/file/d/1hT-vjca--y3dbnGe2-ggWVgNK_XDYyD3/view?usp=sharing";

const features = [
  {
    number: "01",
    icon: "⌖",
    title: "Discover cats around you",
    description:
      "Explore an interactive community map to find neighborhood cats and browse sightings from nearby players.",
  },
  {
    number: "02",
    icon: "◎",
    title: "Capture every encounter",
    description:
      "Photograph a cat or choose an image from your gallery, then add a nickname, appearance details, and location.",
  },
  {
    number: "03",
    icon: "▤",
    title: "Build your collection",
    description:
      "Keep a personal album of the cats you discover. Revisit favorite photos and watch your collection grow.",
  },
  {
    number: "04",
    icon: "✳",
    title: "Explore through cats",
    description:
      "See a familiar face in another neighborhood, find new places to wander, and add your own sightings to the map.",
  },
  {
    number: "05",
    icon: "♡",
    title: "Meet a community of cat lovers",
    description:
      "Share discoveries with other players. When someone spots a cat you know, they can add another chapter to its story.",
  },
  {
    number: "06",
    icon: "✦",
    title: "Make every discovery count",
    description:
      "Earn experience, unlock achievements, and celebrate the milestones you reach as your collection expands.",
  },
];

export const metadata = {
  title: "CatQuest | Azhar S",
  description:
    "Discover real-world cats, capture sightings, grow your collection, and explore a map made by cat lovers.",
};

export default function CatQuestPage() {
  return (
    <main className={styles.page}>
      <div className={styles.ambient} aria-hidden="true" />
      <header className={styles.nav}>
        <Link href="/projects" className={styles.backLink}>
          <span aria-hidden="true">←</span> All projects
        </Link>
        <a className={styles.navDownload} href={downloadUrl} target="_blank" rel="noreferrer">
          Get CatQuest <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span /> A LITTLE ADVENTURE FOR CAT PEOPLE</p>
          <h1>Every street has a story. <em>Find its cats.</em></h1>
          <p className={styles.lede}>
            Discover cats. Collect memories. Explore your world. CatQuest turns
            everyday cat encounters into a playful adventure shared by a
            community of curious cat lovers.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href={downloadUrl} target="_blank" rel="noreferrer">
              Download CatQuest <span aria-hidden="true">↗</span>
            </a>
            <a className={styles.textButton} href="#how-it-works">
              See how it works <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className={styles.heroNote}>
            <span className={styles.noteIcon}>✳</span>
            <span>Small discoveries. A world of new friends.</span>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.sunHalo} aria-hidden="true" />
          <div className={`${styles.orbit} ${styles.orbitOne}`} aria-hidden="true" />
          <div className={`${styles.orbit} ${styles.orbitTwo}`} aria-hidden="true" />
          <div className={styles.iconCard}>
            <img src={iconUrl} alt="CatQuest cat pin app icon" />
          </div>
          <div className={`${styles.floatCard} ${styles.mapCard}`}>
            <span className={styles.mapPin}>⌖</span>
            <span><strong>A new friend nearby</strong><small>Curiosity is just around the corner</small></span>
          </div>
          <div className={`${styles.floatCard} ${styles.collectionCard}`}>
            <span className={styles.catFace}>🐈</span>
            <span><strong>Your collection</strong><small>One more memory saved</small></span>
            <span className={styles.plus}>+</span>
          </div>
          <span className={`${styles.sparkle} ${styles.sparkleA}`} aria-hidden="true">✳</span>
          <span className={`${styles.sparkle} ${styles.sparkleB}`} aria-hidden="true">✦</span>
        </div>
      </section>

      <div className={styles.ticker} aria-label="Find cats, capture moments, complete your collection">
        <div className={styles.tickerTrack}>
          {[0, 1].map((copy) => (
            <span key={copy} aria-hidden={copy === 1}>
              FIND CATS <i>✳</i> CAPTURE MOMENTS <i>✳</i> COMPLETE YOUR COLLECTION <i>✳</i> EXPLORE TOGETHER <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <section className={styles.features} id="how-it-works">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}><span /> YOUR NEXT FAVORITE CAT IS OUT THERE</p>
            <h2>Take the long way home.</h2>
          </div>
          <p>Every walk can become a little more magical when you know who might be waiting around the corner.</p>
        </div>
        <div className={styles.featureGrid}>
          {features.map((feature) => (
            <article className={styles.featureCard} key={feature.number}>
              <div className={styles.featureTop}><span>{feature.number}</span><b aria-hidden="true">{feature.icon}</b></div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.community}>
        <div className={styles.communityText}>
          <p className={styles.eyebrow}><span /> A MAP MADE BY CAT LOVERS</p>
          <h2>One sighting can make someone&apos;s day.</h2>
          <p>
            CatQuest brings together all the little encounters that make a
            neighborhood feel like home. Spot a cat, save its story, and see
            the world through the eyes of fellow explorers.
          </p>
          <ul>
            <li><span>✓</span> Give every cat a nickname and a story</li>
            <li><span>✓</span> Add sightings to a shared community map</li>
            <li><span>✓</span> Grow your album one happy encounter at a time</li>
          </ul>
        </div>
        <div className={styles.mapIllustration} aria-label="Illustration of cat sightings on a neighborhood map">
          <div className={styles.mapRoads} aria-hidden="true" />
          <span className={`${styles.mapLabel} ${styles.labelA}`}>Purrfect Park</span>
          <span className={`${styles.mapLabel} ${styles.labelB}`}>Little Corner Café</span>
          <span className={`${styles.mapLabel} ${styles.labelC}`}>Old Town</span>
          <span className={`${styles.sighting} ${styles.sightingA}`}><b>🐈</b></span>
          <span className={`${styles.sighting} ${styles.sightingB}`}><b>🐈‍⬛</b></span>
          <span className={`${styles.sighting} ${styles.sightingC}`}><b>🐈</b></span>
          <span className={`${styles.sighting} ${styles.sightingD}`}><b>🐱</b></span>
          <span className={styles.youAreHere}><i /> YOU ARE HERE</span>
        </div>
      </section>

      <section className={styles.respect}>
        <span className={styles.respectIcon}>♡</span>
        <div>
          <p className={styles.eyebrow}>GOOD ADVENTURES ARE GENTLE</p>
          <p>CatQuest is about appreciating real cats. Observe from a safe distance, never chase or disturb them, and let every cat set the pace.</p>
        </div>
      </section>

      <section className={styles.downloadSection}>
        <div className={styles.downloadGlow} aria-hidden="true" />
        <div className={styles.downloadCopy}>
          <p className={styles.eyebrow}><span /> YOUR NEXT ADVENTURE IS WAITING</p>
          <h2>Somewhere out there, a cat is ready to be discovered.</h2>
          <p>From the familiar orange cat on your block to a new feline friend on your next trip, make every encounter a memory worth keeping.</p>
          <a className={styles.primaryButton} href={downloadUrl} target="_blank" rel="noreferrer">
            Start your adventure <span aria-hidden="true">↗</span>
          </a>
          <strong className={styles.signoff}>Find cats. Capture moments. Complete your collection. <span>🐈</span></strong>
        </div>
        <a className={styles.qrCard} href={downloadUrl} target="_blank" rel="noreferrer" aria-label="Scan or open link to download CatQuest">
          <img src={qrCodeUrl} alt="QR code to download CatQuest" />
          <span>SCAN TO JOIN THE QUEST <b aria-hidden="true">↗</b></span>
        </a>
      </section>

      <footer className={styles.footer}>
        <Link href="/projects"><span aria-hidden="true">←</span> Back to all projects</Link>
        <span>Made for the curious, and the cats they meet.</span>
        <Link href="/projects/catquest/privacy">Privacy policy</Link>
      </footer>
    </main>
  );
}
