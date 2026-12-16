
export default function Illustration() {
  const small = '/images/community-720.webp';
  const large = '/images/community.webp';
  return (
    <img
      src={large}
      srcSet={`${small} 720w, ${large} 1200w`}
      sizes="(max-width: 48rem) 92vw, 46vw"
      alt="Illustration of a Mozy IT trainer helping people of all ages use laptops and phones"
      width="1200"
      height="800"
      loading="lazy"
    />
  );
}
