import { useContext } from 'react';
import { NavigationContext } from '../scrollNav.js';

export default function ScrollLink({ href, onClick, children, ...rest }) {
  const navigate = useContext(NavigationContext);
  if (!navigate || !href || !href.startsWith('#')) {
    return (
      <a href={href} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  const handleClick = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    e.preventDefault();
    e.stopPropagation();
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
