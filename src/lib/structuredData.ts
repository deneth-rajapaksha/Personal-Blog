const siteUrl = 'https://blog.denethrajapaksha.com';
const siteName = "Deneth's Blog";
const defaultImage = siteUrl + '/og-image.png';

function absoluteUrl(pathOrUrl: string) {
  return new URL(pathOrUrl, siteUrl).toString();
}

export function blogPostSchema({ title, description, date, updatedDate, image, url, authorName }: {
  title: string;
  description: string;
  date: Date;
  updatedDate?: Date;
  image?: string;
  url: string;
  authorName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": title,
    "description": description,
    "datePublished": date.toISOString(),
    "dateModified": (updatedDate ?? date).toISOString(),
    "image": image ? absoluteUrl(image) : defaultImage,
    "url": url,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": url,
    },
    "author": {
      "@type": "Person",
      "name": authorName,
    },
    "publisher": {
      "@type": "Organization",
      "name": siteName,
      "logo": {
        "@type": "ImageObject",
        "url": siteUrl + '/logo.png',
      },
    },
  };
}

export function topicPageSchema({ title, description, url }: {
  title: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": title,
    "description": description,
    "url": url,
  };
}
