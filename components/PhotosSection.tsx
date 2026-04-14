import Image from "next/image";

const photos = [
  { src: "https://s3-media0.fl.yelpcdn.com/bphoto/75g2nIOWfBcWbzoN3A1-SQ/l.jpg", alt: "Electrical panel work by Noel's Electrical Contracting Modesto" },
  { src: "https://s3-media0.fl.yelpcdn.com/bphoto/itFYjnIsVSL-aW0peYL2QA/l.jpg", alt: "Residential electrical installation by Noel's" },
  { src: "https://s3-media0.fl.yelpcdn.com/bphoto/kbZ3QfDNqEufqP0vstDp3w/l.jpg", alt: "Commercial electrical work by Noel's Contracting" },
  { src: "https://s3-media0.fl.yelpcdn.com/bphoto/SMHvEQWyuhBcVdvqlnPQmg/l.jpg", alt: "Wiring and electrical service by Noel's in Modesto CA" },
];

export default function PhotosSection() {
  return (
    <section
      style={{
        padding: "72px 0",
        backgroundColor: "oklch(0.94 0.010 85)",
        fontFamily: "'Nunito Sans', sans-serif",
      }}
      aria-labelledby="photos-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ marginBottom: "36px" }}>
          <div style={{
            fontSize: "12px",
            fontFamily: "'Nunito Sans', sans-serif",
            fontWeight: 700,
            letterSpacing: "0.10em",
            textTransform: "uppercase",
            color: "oklch(0.62 0.130 55)",
            marginBottom: "10px",
          }}>
            Our Work
          </div>
          <h2
            id="photos-heading"
            style={{
              fontFamily: "'Petrona', serif",
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 700,
              color: "oklch(0.22 0.050 237)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Meticulous on Every Job
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "12px",
        }} className="sm:grid-cols-4">
          {photos.map((photo, i) => (
            <div
              key={i}
              style={{
                borderRadius: "10px",
                overflow: "hidden",
                aspectRatio: "4/3",
                position: "relative",
                backgroundColor: "oklch(0.88 0.014 85)",
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
