export function useGetLocalePath() {
  function localePath(targetCode: 'es' | 'en', path: string): string {
    const withoutPrefix = path === '/en' || path.startsWith('/en/') ? path.slice(3) || '/' : path;

    if (targetCode === 'es') return withoutPrefix;
    return withoutPrefix === '/' ? '/en' : `/en${withoutPrefix}`;
  }

  return { localePath };
}
