export default function Button({ children, onClick, variant = 'primary', disabled = false, type = 'button' }) {
  return (
    <button
      type={type}
      className={"btn " + (variant === 'primary' ? 'btn-primary' : 'btn-ghost')}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
