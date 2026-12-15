export default function Icon({ name, className = '', size, fill }: { name: string; className?: string; size?: number | string; fill?: boolean }) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{ ...(size ? { fontSize: size } : {}), ...(fill ? { fontVariationSettings: "'FILL' 1" } : {}) }}
      aria-hidden="true"
    >
      {name}
    </span>
  )
}
