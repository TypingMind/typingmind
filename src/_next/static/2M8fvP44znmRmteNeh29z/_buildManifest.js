self.__BUILD_MANIFEST = {
  "/": [
    "static/chunks/3e2l98k6ssyhd.js"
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
};self.__TURBOPACK_PAGE_BOOTSTRAP = {"/":{"otherChunks":["static/chunks/1evxu8zw36jgu.js","static/chunks/3ovlw8u_h4quj.js","static/chunks/3bmnz58t9l5al.js","static/chunks/1hzbbbk_99w78.js","static/chunks/3mz7gy01dnblr.js","static/chunks/1p_5vyb70k3hy.js","static/chunks/0mwbg8k71pwn1.js","static/chunks/187v3egp0q7_c.js","static/chunks/3edows48wgmm1.js","static/chunks/0ub80e8s2l07x.js","static/chunks/0m24_dud2cuds.js","static/chunks/0avq1mkmzwqbb.js","static/chunks/43vt37_xb04e8.js","static/chunks/3s0t6xfv38ryq.js","static/chunks/3nv57cmvunzxd.js","static/chunks/3fa0eqwrrqxzd.js","static/chunks/3igh1wmfwz0gn.js","static/chunks/42gt_1d0dweag.js","static/chunks/0xx9lb6bkzcyk.js","static/chunks/28vo4a_d_trrs.js","static/chunks/05mpzhoiy6q_u.js","static/chunks/1353bncb8rv57.js","static/chunks/3om0vt2edhveo.js","static/chunks/2x-3scv9u-vs2.js","static/chunks/39599kjvy1iyq.css"],"runtimeModuleIds":[827210,921899]},"/_app":{"otherChunks":["static/chunks/084ecma4e83d8.js","static/chunks/2bmduz3w0xi69.js","static/chunks/2eqg6w5h1z3yg.js","static/chunks/419kxv1e8k1p9.js","static/chunks/2t300m4cxx8pf.js","static/chunks/2yhsf_z04xzwz.js","static/chunks/209z69doox3d1.js","static/chunks/3b75x93m7i-ts.js","static/chunks/0xikq9dgt5tmz.js","static/chunks/32vgvl1mnwz6b.js","static/chunks/0m3aiz4ixh0jp.js","static/chunks/3kr39759_rli3.js","static/chunks/1odnvt-ux_2sr.js","static/chunks/3a6hbyo4tyeys.js","static/chunks/2vgfmie13p-d3.css","static/chunks/0w0q6yznvr5ep.css","static/chunks/2cvxhhfyty1gk.css"],"runtimeModuleIds":[827210,756703]},"/_error":{"otherChunks":["static/chunks/2aguvm5ax2set.js"],"runtimeModuleIds":[827210,265372]}};self.__TURBOPACK_CHUNK_LOADING_GLOBAL = "TURBOPACK";self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()