export const BASE_PATH = "/PORTFOLIO_ALEJANDRO_DEVELOPER";

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
