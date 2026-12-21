import { profile } from '../data/profile.js';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {profile.name} ({profile.preferredName}) · {profile.location}
      </p>
    </footer>
  );
}
