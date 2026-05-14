import { navigateToHash } from '../scrollNav.js';

export default function ScrollLink({ href, onClick, children, ...rest }) {
  if (!href || !href.startsWith('#')) {
    return (
      <a href={href} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    e.preventDefault();
    e.stopPropagation();
    navigateToHash(href, { instant: false });
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
