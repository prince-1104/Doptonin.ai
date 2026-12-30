export const LINKEDIN_URL = "https://www.linkedin.com/in/prince1104/";

type LinkedInLinkProps = {
  compact?: boolean;
  className?: string;
};

export function LinkedInLink({ compact = false, className = "" }: LinkedInLinkProps) {
  return (
    <a
      href={LINKEDIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-linkedin whitespace-nowrap ${compact ? "min-h-11 px-3.5 text-sm sm:px-5" : ""} ${className}`}
      aria-label="Visit our founder on LinkedIn (opens in a new tab)"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <path d="M5.4 7.8H2V22h3.4V7.8ZM3.7 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM22 13.9c0-4.3-2.3-6.3-5.3-6.3a4.6 4.6 0 0 0-4.1 2.2v-2H9.2V22h3.4v-7.9c0-2.1.4-4.1 3-4.1 2.5 0 2.6 2.4 2.6 4.2V22H22v-8.1Z" />
      </svg>
      {compact ? "LinkedIn" : "Connect on LinkedIn"}
    </a>
  );
}
