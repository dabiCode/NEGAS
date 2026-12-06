// Seller's Facebook profile picture, with an optional small platform badge (Messenger, Facebook…).
export default function SellerAvatar({ name, badge, badgeColor, className = 'size-12' }) {
  const Badge = badge
  return (
    <span className={`relative shrink-0 ${className}`}>
      <img src="/brand/neggy.png" alt={name || ''} className="size-full rounded-full object-cover" />
      {Badge && (
        <span
          className="absolute -bottom-1 -right-1 grid size-5 place-items-center rounded-full text-white ring-2 ring-surface"
          style={{ background: badgeColor }}
        >
          <Badge size={11} />
        </span>
      )}
    </span>
  )
}
