import Link from 'next/link';

const Tag = ({tag}) => {
  return (
    <Link
      key={tag}
      href={`/tags/${tag}`}
      className="mr-2 inline-flex rounded-md bg-app-surface px-2 py-1 text-xs font-medium text-app-foreground-muted ring-1 ring-inset ring-app-border transition hover:bg-app-surface-hover hover:text-app-foreground"
    >
      {tag}
    </Link>
  );
};

export default Tag;
