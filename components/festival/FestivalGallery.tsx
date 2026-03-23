import Image from "next/image";
import { FESTIVAL_GALLERY } from "@/data/festivalGallery";
import styles from "./festival-gallery.module.css";

export function FestivalGallery() {
  return (
    <section className={styles.root} aria-label="Festival">
      <div className={styles.hero}>
        <Image
          className={styles.heroImg}
          src={FESTIVAL_GALLERY.hero}
          alt=""
          fill
          priority
          sizes="100vw"
        />
      </div>
    </section>
  );
}
