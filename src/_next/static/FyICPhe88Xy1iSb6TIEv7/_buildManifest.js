self.__BUILD_MANIFEST = {
  "/": [
    "static/chunks/105waqx31wjhm.js"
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
};self.__TURBOPACK_PAGE_BOOTSTRAP = {"/":{"otherChunks":["static/chunks/39vdrhepbf0eg.js","static/chunks/34paxt75mqi5x.js","static/chunks/01hcifcjd67sh.js","static/chunks/2xtukzaeocuz2.js","static/chunks/2t0y6554mulh1.js","static/chunks/4517zn6tydmdc.js","static/chunks/1ikohrs4ky51c.js","static/chunks/14wh1ecwfvco0.js","static/chunks/2mceyxtftyme1.js","static/chunks/1hzbbbk_99w78.js","static/chunks/0_p6wv8k6jqho.js","static/chunks/2gt_ij8vg0bs9.js","static/chunks/0m-29qcqtknte.js","static/chunks/3igh1wmfwz0gn.js","static/chunks/3s0t6xfv38ryq.js","static/chunks/1drnof9j1lbg6.js","static/chunks/2t3a1eq7wjh-x.js","static/chunks/187v3egp0q7_c.js","static/chunks/11-e0l2-pvhni.js","static/chunks/3-sa2nz8jje8m.js","static/chunks/3y24rthdd5toa.js","static/chunks/332j0109w2kcx.js","static/chunks/194_na3n38dkg.js","static/chunks/2zcu-5euk7uod.js","static/chunks/2uy12jnijak6i.js","static/chunks/2emns4w73-6d4.js","static/chunks/3u7e9jq2llzd-.js","static/chunks/39599kjvy1iyq.css"],"runtimeModuleIds":[827210,921899]},"/_app":{"otherChunks":["static/chunks/0tg79um1uo129.js","static/chunks/2bmduz3w0xi69.js","static/chunks/3tsqsb1a9wlb8.js","static/chunks/0dc71o49dnzdd.js","static/chunks/06lafgm23h1my.js","static/chunks/0itut83f7a-a2.js","static/chunks/32vgvl1mnwz6b.js","static/chunks/3b75x93m7i-ts.js","static/chunks/3qgvii8uevk6f.js","static/chunks/1gq3qq9b0opqh.js","static/chunks/1_irvl8qnk6lo.js","static/chunks/1k4dvc1gg75kr.js","static/chunks/1ef2ra7pungcg.js","static/chunks/2vgfmie13p-d3.css","static/chunks/3qd26821xv_hk.css","static/chunks/2cvxhhfyty1gk.css"],"runtimeModuleIds":[827210,756703]},"/_error":{"otherChunks":["static/chunks/2zpas1v4guyz-.js"],"runtimeModuleIds":[827210,265372]}};self.__TURBOPACK_CHUNK_LOADING_GLOBAL = "TURBOPACK";self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()