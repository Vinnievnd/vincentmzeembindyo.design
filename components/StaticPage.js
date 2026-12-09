import StaticBehaviors from "@/components/StaticBehaviors";

/*
 * Renders a page generated from the static site by scripts/sync-static.mjs:
 * its extra font stylesheets, page-level <style>, the page markup (server-rendered
 * as-is), and the page's original scripts (run client-side after mount).
 */
export default function StaticPage({ label, bodyClass, fonts = [], css, html, scripts = [] }) {
  return (
    <>
      {fonts.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      {css ? <style dangerouslySetInnerHTML={{ __html: css }} /> : null}
      <div className="static-page" style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />
      <StaticBehaviors label={label} bodyClass={bodyClass} scripts={scripts} />
    </>
  );
}
