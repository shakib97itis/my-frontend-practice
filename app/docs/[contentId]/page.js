import ContentDisplay from '@/components/ContentDisplay';
import React from 'react';

async function ContentPage({params}) {
  const {contentId} = await params;

  return <ContentDisplay id={contentId} />;
}

export default ContentPage;
