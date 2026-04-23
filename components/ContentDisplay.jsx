import {getDocumentContent} from '@/lib/docs';
import Link from 'next/link';
import Tag from './Tag';

const ContentDisplay = async ({id}) => {
  const documentContent = await getDocumentContent(id);

  console.log(documentContent);

  return (
    <article className="prose">
      <h1>{documentContent.title}</h1>
      <div className="mt-4 text-sm text-app-foreground-soft">
        <span>Published On: {documentContent.date}</span> by{' '}
        <Link
          className="font-medium text-app-accent hover:text-app-accent-strong"
          href={`/author/${documentContent.author}`}
        >
          {documentContent.author}
        </Link>{' '}
        under the{' '}
        <Link
          className="font-medium text-app-accent hover:text-app-accent-strong"
          href={`/categories/${documentContent.category}`}
        >
          {documentContent.category}
        </Link>{' '}
        category.
      </div>
      <div className="mt-4 mb-8">
        {documentContent.tags &&
          documentContent.tags.map((tag) => <Tag key={tag} tag={tag} />)}
      </div>
      <div
        className="lead"
        dangerouslySetInnerHTML={{__html: documentContent.contentHtml}}
      />
    </article>
  );
};

export default ContentDisplay;
