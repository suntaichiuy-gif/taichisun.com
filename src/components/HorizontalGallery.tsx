import type React from "react"
import { useRef, useState } from "react"
import styles from "@/styles/HorizontalGallery.module.css"

interface Image {
  src: string
  alt: string
  title?: string
  description?: string
}

interface HorizontalGalleryProps {
  images: Image[]
}

const HorizontalGallery: React.FC<HorizontalGalleryProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedImage, setSelectedImage] = useState<Image | null>(null)

  const openPopup = (image: Image) => {
    setSelectedImage(image)
  }

  const closePopup = () => {
    setSelectedImage(null)
  }

  // Tira horizontal: las flechas desplazan una foto; en el teléfono se desliza con el dedo.
  const trackRef = useRef<HTMLDivElement>(null)
  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    const item = el.querySelector("figure") as HTMLElement | null
    el.scrollBy({ left: dir * ((item?.offsetWidth ?? 300) + 20), behavior: "smooth" })
  }

  return (
    <div className={styles.galleryContainer}>
      <div className={styles.controls}>
        <button type="button" className={styles.navButton} onClick={() => scrollBy(-1)} aria-label="Foto anterior">←</button>
        <button type="button" className={styles.navButton} onClick={() => scrollBy(1)} aria-label="Foto siguiente">→</button>
      </div>
      <div className={styles.track} ref={trackRef}>
        {images.map((image) => (
          <figure key={image.src} className={styles.item}>
            <button type="button" className={styles.itemButton} onClick={() => openPopup(image)}>
              <img src={image.src || "/placeholder.svg"} alt={image.alt} loading="lazy" className={styles.galleryImage} />
            </button>
            {(image.title || image.alt) && <figcaption className={styles.caption}>{image.title || image.alt}</figcaption>}
          </figure>
        ))}
      </div>
      {selectedImage && (
        <div className={styles.popupOverlay} onClick={closePopup}>
          <div className={styles.popupContent} onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.src || "/placeholder.svg"} alt={selectedImage.alt} className={styles.popupImage} />
            {selectedImage.title && <h3 className={styles.popupTitle}>{selectedImage.title}</h3>}
            {selectedImage.description && <p className={styles.popupDescription}>{selectedImage.description}</p>}
            <button className={styles.closeButton} onClick={closePopup}>
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default HorizontalGallery

