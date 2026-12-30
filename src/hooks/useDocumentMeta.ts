import { useEffect } from 'react';
import { BUSINESS } from '../data/business';

interface MetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  noindex?: boolean;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}

export function useDocumentMeta({
  title,
  description,
  canonicalPath,
  noindex = false,
}: MetaOptions) {
  useEffect(() => {
    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    if (canonicalPath) {
      const canonicalUrl = `${BUSINESS.domain}${canonicalPath}`;
      setMetaTag('property', 'og:url', canonicalUrl);
      let canonicalTag = document.querySelector<HTMLLinkElement>(
        'link[rel="canonical"]',
      );
      if (!canonicalTag) {
        canonicalTag = document.createElement('link');
        canonicalTag.rel = 'canonical';
        document.head.appendChild(canonicalTag);
      }
      canonicalTag.href = canonicalUrl;
    }
  }, [title, description, canonicalPath, noindex]);
}
