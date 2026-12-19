<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>XML Sitemap | VirajVerse Portfolio</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, Arial, sans-serif;
            background: #fafafa;
            color: #09090b;
            line-height: 1.5;
            padding: 36px 20px 60px;
          }
          .wrap {
            max-width: 1020px;
            margin: 0 auto;
          }
          .top {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            margin-bottom: 24px;
          }
          .brand {
            display: flex;
            align-items: center;
            gap: 12px;
          }
          .logo {
            width: 40px;
            height: 40px;
            border-radius: 10px;
            border: 1px solid rgba(9,9,11,0.08);
            object-fit: cover;
          }
          h1 {
            font-size: 22px;
            font-weight: 700;
            letter-spacing: -0.025em;
            color: #09090b;
          }
          .subtitle {
            font-size: 13px;
            color: #52525b;
            margin-top: 2px;
          }
          .pill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 5px 11px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            background: #eef2ff;
            color: #3730a3;
            border: 1px solid #c7d2fe;
            margin-left: 8px;
            vertical-align: middle;
          }
          .home-btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 9px 16px;
            border-radius: 999px;
            background: #09090b;
            color: #ffffff;
            text-decoration: none;
            font-size: 13px;
            font-weight: 600;
            transition: background 0.15s ease;
          }
          .home-btn:hover { background: #4f46e5; }
          .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 12px;
            margin-bottom: 20px;
          }
          .stat {
            background: #ffffff;
            border: 1px solid rgba(9,9,11,0.08);
            border-radius: 14px;
            padding: 16px 18px;
            box-shadow: 0 1px 2px rgba(9,9,11,0.03);
          }
          .stat-label {
            font-size: 11px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: #71717a;
          }
          .stat-value {
            font-size: 26px;
            font-weight: 700;
            letter-spacing: -0.03em;
            color: #09090b;
            margin-top: 4px;
          }
          .stat-value.accent { color: #4f46e5; }
          .card {
            background: #ffffff;
            border: 1px solid rgba(9,9,11,0.08);
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(9,9,11,0.04);
          }
          .table-wrap {
            overflow-x: auto;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            font-size: 13px;
          }
          thead th {
            background: #f4f4f5;
            color: #52525b;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.07em;
            padding: 12px 16px;
            border-bottom: 1px solid rgba(9,9,11,0.08);
            white-space: nowrap;
          }
          tbody tr {
            border-bottom: 1px solid rgba(9,9,11,0.05);
            transition: background 0.12s ease;
          }
          tbody tr:last-child { border-bottom: none; }
          tbody tr:hover { background: #f8fafc; }
          td {
            padding: 12px 16px;
            vertical-align: middle;
          }
          .url-link {
            color: #09090b;
            text-decoration: none;
            font-weight: 500;
            word-break: break-word;
          }
          .url-link:hover {
            color: #4f46e5;
            text-decoration: underline;
          }
          .badge {
            display: inline-block;
            padding: 3px 9px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 600;
            white-space: nowrap;
          }
          .badge-core {
            background: #ecfdf5;
            color: #047857;
            border: 1px solid #a7f3d0;
          }
          .badge-proj {
            background: #eef2ff;
            color: #3730a3;
            border: 1px solid #c7d2fe;
          }
          .prio {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 12px;
            font-weight: 600;
            color: #27272a;
          }
          .prio-track {
            width: 52px;
            height: 6px;
            border-radius: 999px;
            background: #e4e4e7;
            overflow: hidden;
          }
          .prio-fill {
            height: 100%;
            border-radius: 999px;
            background: #4f46e5;
          }
          .mono {
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 12px;
            color: #52525b;
            white-space: nowrap;
          }
          .freq {
            text-transform: capitalize;
            color: #52525b;
            font-size: 12px;
          }
          .note {
            margin-top: 18px;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            gap: 10px;
            font-size: 12px;
            color: #71717a;
            padding: 0 4px;
          }
          .note code {
            font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 11px;
            background: #f4f4f5;
            color: #27272a;
            padding: 2px 6px;
            border-radius: 5px;
            border: 1px solid rgba(9,9,11,0.06);
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <header class="top">
            <div class="brand">
              <img class="logo" src="/icon-192.png" alt="VirajVerse"/>
              <div>
                <h1>
                  VirajVerse Portfolio
                  <span class="pill">XML Sitemap</span>
                </h1>
                <p class="subtitle">Live crawl index for Google, Bing, and AI search engines. Raw XML stays 100% standards-compliant.</p>
              </div>
            </div>
            <a class="home-btn" href="/">Back to Portfolio</a>
          </header>

          <section class="stats">
            <div class="stat">
              <div class="stat-label">Total URLs</div>
              <div class="stat-value accent"><xsl:value-of select="count(s:urlset/s:url)"/></div>
            </div>
            <div class="stat">
              <div class="stat-label">Core Pages</div>
              <div class="stat-value"><xsl:value-of select="count(s:urlset/s:url[not(contains(s:loc, '/projects/'))])"/></div>
            </div>
            <div class="stat">
              <div class="stat-label">Case Studies</div>
              <div class="stat-value"><xsl:value-of select="count(s:urlset/s:url[contains(s:loc, '/projects/')])"/></div>
            </div>
          </section>

          <main class="card">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>URL</th>
                    <th>Type</th>
                    <th>Priority</th>
                    <th>Frequency</th>
                    <th>Last Updated</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="s:urlset/s:url">
                    <xsl:sort select="s:priority" order="descending"/>
                    <tr>
                      <td>
                        <a class="url-link">
                          <xsl:attribute name="href">
                            <xsl:value-of select="s:loc"/>
                          </xsl:attribute>
                          <xsl:value-of select="s:loc"/>
                        </a>
                      </td>
                      <td>
                        <xsl:choose>
                          <xsl:when test="contains(s:loc, '/projects/')">
                            <span class="badge badge-proj">Case Study</span>
                          </xsl:when>
                          <xsl:otherwise>
                            <span class="badge badge-core">Core Page</span>
                          </xsl:otherwise>
                        </xsl:choose>
                      </td>
                      <td>
                        <div class="prio">
                          <div class="prio-track">
                            <div class="prio-fill">
                              <xsl:attribute name="style">
                                <xsl:text>width:</xsl:text>
                                <xsl:value-of select="number(s:priority) * 100"/>
                                <xsl:text>%</xsl:text>
                              </xsl:attribute>
                            </div>
                          </div>
                          <span><xsl:value-of select="format-number(s:priority, '0.0')"/></span>
                        </div>
                      </td>
                      <td class="freq"><xsl:value-of select="s:changefreq"/></td>
                      <td class="mono"><xsl:value-of select="substring(s:lastmod, 1, 10)"/></td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </div>
          </main>

          <footer class="note">
            <span>Rendered natively with <code>/sitemap.xsl</code> (no browser extensions needed).</span>
            <span>Standard: <code>sitemaps.org/schemas/sitemap/0.9</code></span>
          </footer>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
