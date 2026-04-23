import ContentDisplay from '@/components/ContentDisplay';
import React from 'react';

async function SubContentPage({params}) {
  const {subContentId} = await params;

  return <ContentDisplay id={subContentId} />;
}

export default SubContentPage;
