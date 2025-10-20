export function createPageUrl(pageName) {
  const pages = {
    Feed: "/",
    NovoPost: "/novo",
  };

  return pages[pageName] || "/";
}
