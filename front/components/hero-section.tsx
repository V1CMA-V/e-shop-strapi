import Link from 'next/link'

interface HeroSectionData {
  heading: string
  subHeading: string
  image: {
    url: string
    alternativeText?: string
  }
  link: {
    href: string
    label: string
  }
}
export const styles = {
  header: 'relative h-[600px] overflow-hidden',
  backgroundImage: 'absolute inset-0 object-cover w-full h-full blur-xs',
  overlay:
    'relative z-10 flex flex-col items-center justify-center h-full text-white bg-black/50',
  heading: 'text-4xl font-bold md:text-5xl lg:text-6xl',
  subHeading: 'mt-4 text-lg md:text-xl lg:text-2xl',
  button:
    'mt-8 inline-flex items-center justify-center px-6 py-3 text-base font-medium text-black bg-white rounded-md shadow hover:bg-gray-100 transition-colors duration-300',
}

export default function HeroSection({ data }: { data: HeroSectionData }) {
  if (!data) return null

  const { heading, subHeading, link, image } = data

  const imageUrl = image?.url?.startsWith('http')
    ? image.url
    : `${process.env.NEXT_PUBLIC_STRAPI_URL}${image?.url}`

  return (
    <header className={styles.header}>
      <img
        src={imageUrl}
        alt={image?.alternativeText || ''}
        className={styles.backgroundImage}
        height={1080}
        width={1920}
        style={{
          aspectRatio: '1920/1080',
          objectFit: 'cover',
        }}
      />

      <div className={styles.overlay}>
        <h1 className={styles.heading}>{heading}</h1>
        <p className={styles.subHeading}>{subHeading}</p>
        <Link href={link?.href} className={styles.button}>
          {link?.label}
        </Link>
      </div>
    </header>
  )
}
