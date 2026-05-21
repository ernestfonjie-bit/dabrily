// @ts-nocheck — Netlify Edge Functions use Deno runtime types not available locally
export default async function handler(request: Request, context: unknown) {
  const acceptLanguage = request.headers.get('accept-language') ?? ''
  const url = new URL(request.url)

  // Already has a locale prefix — don't redirect
  if (url.pathname.startsWith('/en') || url.pathname.startsWith('/fr')) {
    return
  }

  const isFrench =
    acceptLanguage.startsWith('fr') ||
    acceptLanguage.includes('fr-CA') ||
    acceptLanguage.includes('fr-FR')

  const targetLocale = isFrench ? 'fr' : 'en'
  url.pathname = `/${targetLocale}${url.pathname}`

  return Response.redirect(url.toString(), 302)
}
