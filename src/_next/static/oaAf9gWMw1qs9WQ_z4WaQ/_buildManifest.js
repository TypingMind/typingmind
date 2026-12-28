self.__BUILD_MANIFEST = {
  "/": [
    "static/chunks/3c7uncws89_k3.js"
  ],
  "/_error": [
    "static/chunks/0-194ke4c10zz.js"
  ],
  "__rewrites": {
    "afterFiles": [
      {
        "has": [
          {
            "type": "host",
            "value": "(?:www\\.typingmind\\.com|www\\.typingmind\\.com|(?:[a-z0-9-]+\\.)*typingmind\\.com|(?:[a-z0-9-]+\\.)+vercel\\.app|localhost|\\d{1,3}(?:\\.\\d{1,3}){3})"
          }
        ],
        "source": "/:siteLocale(de|zh-CN|vi|el|fr|it|ru|uk|es|pt|lb|nl|ar|ja)",
        "destination": "/home?siteLocale=:siteLocale"
      },
      {
        "has": [
          {
            "type": "host",
            "value": "(?:www\\.typingmind\\.com|www\\.typingmind\\.com|(?:[a-z0-9-]+\\.)*typingmind\\.com|(?:[a-z0-9-]+\\.)+vercel\\.app|localhost|\\d{1,3}(?:\\.\\d{1,3}){3})"
          }
        ],
        "source": "/:siteLocale(de|zh-CN|vi|el|fr|it|ru|uk|es|pt|lb|nl|ar|ja)/:page(apikey|apps|buy|contact|faqs|self-host-guide)",
        "destination": "/:page?siteLocale=:siteLocale"
      },
      {
        "has": [
          {
            "type": "host",
            "value": "(?:www\\.typingmind\\.com|www\\.typingmind\\.com|(?:[a-z0-9-]+\\.)*typingmind\\.com|(?:[a-z0-9-]+\\.)+vercel\\.app|localhost|\\d{1,3}(?:\\.\\d{1,3}){3})"
          }
        ],
        "source": "/:siteLocale(de|zh-CN|vi|el|fr|it|ru|uk|es|pt|lb|nl|ar|ja)/:section(blog|guide|mcp|self-hosted-ai|skills)/:path*",
        "destination": "/:section/:path*?siteLocale=:siteLocale"
      }
    ],
    "beforeFiles": [
      {
        "source": "/:path*.map",
        "destination": "/404"
      },
      {
        "source": "/llms.txt"
      },
      {
        "source": "/kb",
        "destination": "/notused/kb"
      },
      {
        "source": "/kb/:path*",
        "destination": "/notused/kb/:path*"
      },
      {
        "source": "/kb-static/:path*",
        "destination": "/notused/kb-static/:path*"
      },
      {
        "source": "/kb-api/:path*",
        "destination": "/notused/:path*"
      }
    ],
    "fallback": []
  },
  "sortedPages": [
    "/",
    "/_app",
    "/_error"
  ]
};self.__TURBOPACK_PAGE_BOOTSTRAP = {"/":{"otherChunks":["static/chunks/43ufjlh7m6vtb.js","static/chunks/19cxple8yxohc.js","static/chunks/3bmnz58t9l5al.js","static/chunks/0xx9lb6bkzcyk.js","static/chunks/1ffo9_7ybspmg.js","static/chunks/2jdhcjtmi1k67.js","static/chunks/28vo4a_d_trrs.js","static/chunks/3ka2-pwe5-w6e.js","static/chunks/0kk36qzx-06yk.js","static/chunks/1hzbbbk_99w78.js","static/chunks/15r-x-dtm5nat.js","static/chunks/17loncqhrkp6y.js","static/chunks/43vt37_xb04e8.js","static/chunks/0jvcv-wp28sxz.js","static/chunks/3xzx0i6aoydvx.js","static/chunks/2x-3scv9u-vs2.js","static/chunks/1i92iq4nt4wg6.js","static/chunks/3igh1wmfwz0gn.js","static/chunks/3s0t6xfv38ryq.js","static/chunks/187v3egp0q7_c.js","static/chunks/2-9pp0u8syx3h.js","static/chunks/0avq1mkmzwqbb.js","static/chunks/0m24_dud2cuds.js","static/chunks/42gt_1d0dweag.js","static/chunks/3edows48wgmm1.js","static/chunks/39599kjvy1iyq.css"],"runtimeModuleIds":[827210,921899]},"/_app":{"otherChunks":["static/chunks/1byt4dgmhsn5v.js","static/chunks/22szv57ki9wiz.js","static/chunks/2bmduz3w0xi69.js","static/chunks/03nkcdtldunqb.js","static/chunks/1njxponpskg68.js","static/chunks/1m-t3x45dhhgi.js","static/chunks/1sfv_9kyfgg_3.js","static/chunks/0_u-8wxvwgirt.js","static/chunks/3lb7fjkmn8t3w.js","static/chunks/32vgvl1mnwz6b.js","static/chunks/2r4smkizyadcz.js","static/chunks/3b75x93m7i-ts.js","static/chunks/1odnvt-ux_2sr.js","static/chunks/10g3fhmh60qfx.js","static/chunks/0q9xav4_uktxc.js","static/chunks/2vgfmie13p-d3.css","static/chunks/0qslot612dazj.css","static/chunks/2cvxhhfyty1gk.css"],"runtimeModuleIds":[827210,756703]},"/_error":{"otherChunks":["static/chunks/2aguvm5ax2set.js"],"runtimeModuleIds":[827210,265372]}};self.__TURBOPACK_CHUNK_LOADING_GLOBAL = "TURBOPACK";self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()