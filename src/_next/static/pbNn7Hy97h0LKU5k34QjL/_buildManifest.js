self.__BUILD_MANIFEST = {
  "/": [
    "static/chunks/0yii79ueelbox.js"
  ],
  "/_error": [
    "static/chunks/21zgaj3_xhank.js"
  ],
  "__rewrites": {
    "afterFiles": [
      {
        "has": [
          {
            "type": "host",
            "value": "(?:(?:[a-z0-9-]+\\.)*typingmind\\.com|(?:[a-z0-9-]+\\.)+vercel\\.app|localhost|\\d{1,3}(?:\\.\\d{1,3}){3})"
          }
        ],
        "source": "/:siteLocale(de|zh-CN|vi|el|fr|it|ru|uk|es|pt|lb|nl|ar|ja)",
        "destination": "/home?siteLocale=:siteLocale"
      },
      {
        "has": [
          {
            "type": "host",
            "value": "(?:(?:[a-z0-9-]+\\.)*typingmind\\.com|(?:[a-z0-9-]+\\.)+vercel\\.app|localhost|\\d{1,3}(?:\\.\\d{1,3}){3})"
          }
        ],
        "source": "/:siteLocale(de|zh-CN|vi|el|fr|it|ru|uk|es|pt|lb|nl|ar|ja)/:page(apikey|apps|buy|contact|faqs|self-host-guide)",
        "destination": "/:page?siteLocale=:siteLocale"
      },
      {
        "has": [
          {
            "type": "host",
            "value": "(?:(?:[a-z0-9-]+\\.)*typingmind\\.com|(?:[a-z0-9-]+\\.)+vercel\\.app|localhost|\\d{1,3}(?:\\.\\d{1,3}){3})"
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
};self.__TURBOPACK_PAGE_BOOTSTRAP = {"/":{"otherChunks":["static/chunks/2tg-rg8_60j3o.js","static/chunks/422qp26rovpei.js","static/chunks/1p_5vyb70k3hy.js","static/chunks/255c121w10394.js","static/chunks/2ieobv-st7-jj.js","static/chunks/2xv7ziuhxa1lp.js","static/chunks/0hb2_ups3c9wo.js","static/chunks/00r7txoso035x.js","static/chunks/1hzbbbk_99w78.js","static/chunks/26zrwy9e5la2l.js","static/chunks/2xd8ysv9c3_s5.js","static/chunks/1pb2k707ag1zc.js","static/chunks/3s0t6xfv38ryq.js","static/chunks/42gidh_jeyvly.js","static/chunks/0xx9lb6bkzcyk.js","static/chunks/3mk8botaqvygt.js","static/chunks/43vt37_xb04e8.js","static/chunks/3ap94utdz2fw-.js","static/chunks/3igh1wmfwz0gn.js","static/chunks/05mpzhoiy6q_u.js","static/chunks/0u57tlxbie6c8.js","static/chunks/187v3egp0q7_c.js","static/chunks/3v7s-_w-e9q1i.js","static/chunks/39599kjvy1iyq.css"],"runtimeModuleIds":[827210,921899]},"/_app":{"otherChunks":["static/chunks/0xit-ah5-dvaw.js","static/chunks/0nssj451s-nsu.js","static/chunks/2bmduz3w0xi69.js","static/chunks/0jw5btqcp7rus.js","static/chunks/1r7qefw6qp66y.js","static/chunks/0ly5t4j7lf2co.js","static/chunks/2azqnhded7lmy.js","static/chunks/32vgvl1mnwz6b.js","static/chunks/0vnmmwelz89dh.js","static/chunks/3b75x93m7i-ts.js","static/chunks/0itut83f7a-a2.js","static/chunks/0wrno619q1smn.js","static/chunks/19boaugoncbeb.js","static/chunks/2vgfmie13p-d3.css","static/chunks/3whonlalpa75i.css","static/chunks/2cvxhhfyty1gk.css"],"runtimeModuleIds":[827210,756703]},"/_error":{"otherChunks":["static/chunks/2zpas1v4guyz-.js"],"runtimeModuleIds":[827210,265372]}};self.__TURBOPACK_CHUNK_LOADING_GLOBAL = "TURBOPACK";self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()