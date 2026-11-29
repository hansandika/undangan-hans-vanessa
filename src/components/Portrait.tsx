type PortraitProps = {
  src: string
  alt: string
  position?: string
}

export function Portrait({ src, alt, position = 'center' }: PortraitProps) {
  return (
    <figure className="overflow-hidden">
      <img
        src={src}
        alt={alt}
        style={{ objectPosition: position }}
        className="h-[78vh] min-h-[520px] w-full object-cover"
      />
    </figure>
  )
}
