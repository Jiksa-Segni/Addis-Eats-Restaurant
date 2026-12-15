import { Spinner } from './Spinner';

const variants = ['primary', 'secondary', 'ghost', 'danger'];
const sizes = ['sm', 'lg'];

export function Button({
  children,
  variant = 'primary',
  size,
  loading = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const classes = [
    'btn',
    `btn-${variants.includes(variant) ? variant : 'primary'}`,
    size && sizes.includes(size) ? `btn-${size}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} disabled={loading || rest.disabled} {...rest}>
      {loading ? <Spinner size="sm" /> : null}
      {children}
    </button>
  );
}
