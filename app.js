import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "rumahku-com",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.4",
    "resolved": "0.3.4"
  },
  "model": "profile",
  "theme": "default",
  "colorTheme": "chocolaris",
  "site": {
    "name": "rumahku.com",
    "locale": "id",
    "tagline": "Mewujudkan hunian berkarakter melalui arsitektur dan desain interior fungsional.",
    "seo": {
      "title": "Rumahku Studio | Arsitektur & Desain Interior Rini Amarti",
      "description": "Studio arsitektur dan desain interior oleh Rini Amarti. Wujudkan hunian yang indah, nyaman, dan personal bersama rumahku.com.",
      "keywords": [
        "arsitektur",
        "desain interior",
        "arsitek rumah",
        "Rini Amarti",
        "rumahku.com",
        "desain hunian"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "label": "Beranda",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "rumahku.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Layanan",
                "href": "/layanan"
              },
              {
                "label": "Portofolio",
                "href": "/portofolio"
              },
              {
                "label": "Kontak",
                "href": "/kontak"
              }
            ]
          }
        },
        "section#hero": {
          "content": {
            "p.eyebrow": {
              "content": "Studio Arsitektur & Desain Interior"
            },
            "h1.title": {
              "content": "Merancang Ruang Hidup yang Hangat, Estetis, dan Bermakna"
            },
            "p.description": {
              "content": "Bersama Rini Amarti di Rumahku Studio, kami membantu Anda mewujudkan hunian impian lewat perpaduan seni arsitektur dan tata ruang interior yang fungsional."
            },
            "img.media": {
              "attrs": {
                "src": "",
                "alt": ""
              }
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "/portofolio"
                  },
                  "content": "Lihat Portofolio"
                }
              }
            }
          }
        },
        "section#about": {
          "content": {
            "h2.title": {
              "content": "Tentang Rini Amarti & Rumahku Studio"
            },
            "p.description": {
              "content": "Rumahku Studio lahir dari komitmen untuk menghadirkan hunian yang mencerminkan karakter pemiliknya. Setiap proyek dirancang dengan ketelitian arsitektural dan sensitivitas interior agar rumah menjadi tempat terbaik untuk beristirahat dan bertumbuh."
            },
            "img.media": {
              "attrs": {
                "src": "",
                "alt": ""
              }
            }
          }
        },
        "section#benefits": {
          "content": {
            "p.eyebrow": {
              "content": "Nilai Utama Kami"
            },
            "div#benefits": {
              "content": [
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Desain Personalisasi"
                      },
                      "p.description": {
                        "content": "Rancangan yang dikustomisasi penuh sesuai gaya hidup, kebutuhan harian, dan preferensi estetika keluarga Anda."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "",
                          "alt": ""
                        }
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Fungsional & Berkelanjutan"
                      },
                      "p.description": {
                        "content": "Memaksimalkan pencahayaan alami, sirkulasi udara yang baik, dan efisiensi ruang demi kenyamanan jangka panjang."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "",
                          "alt": ""
                        }
                      }
                    }
                  }
                },
                {
                  "article.item": {
                    "content": {
                      "h3.title": {
                        "content": "Pendampingan Menyeluruh"
                      },
                      "p.description": {
                        "content": "Mulai dari penyusunan konsep denah, visualisasi 3D, pemilihan material interior, hingga tahap realisasi."
                      },
                      "img.media": {
                        "attrs": {
                          "src": "",
                          "alt": ""
                        }
                      }
                    }
                  }
                }
              ]
            }
          }
        },
        "section#faq": {
          "content": {
            "h2.title": {
              "content": "Pertanyaan Umum"
            },
            "div#faq": {
              "builder": "accordion",
              "isRoot": true,
              "config": {
                "appearance": "compact",
                "autoClose": true
              },
              "content": [
                {
                  "title": "Bagaimana langkah awal memulai proyek bersama Rumahku Studio?",
                  "description": "Kita akan memulai dengan konsultasi awal untuk membahas kebutuhan ruang, referensi desain, estimasi anggaran, dan jadwal pengerjaan."
                },
                {
                  "title": "Apakah melayani renovasi hunian yang sudah ada?",
                  "description": "Ya, kami melayani proyek pembangunan hunian baru maupun renovasi tata ruang arsitektur dan interior rumah tinggal."
                },
                {
                  "title": "Berapa lama proses perancangan desain berlangsung?",
                  "description": "Waktu pengerjaan umumnya memakan waktu 4 hingga 8 minggu tergantung pada luasan bangunan dan kompleksitas rancangan."
                }
              ]
            }
          }
        },
        "section#cta": {
          "content": {
            "h2.title": {
              "content": "Mari Diskusikan Hunian Impian Anda"
            },
            "p.description": {
              "content": "Konsultasikan gagasan dan rencana hunian Anda bersama arsitek Rini Amarti sekarang."
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "/kontak"
                  },
                  "content": "Hubungi Kami"
                }
              }
            }
          }
        }
      },
      "modules": [
        "animations"
      ]
    },
    {
      "id": "services",
      "route": "/layanan",
      "label": "Layanan",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "rumahku.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Layanan",
                "href": "/layanan"
              },
              {
                "label": "Portofolio",
                "href": "/portofolio"
              },
              {
                "label": "Kontak",
                "href": "/kontak"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {}
          ]
        },
        "div#services": {
          "builder": "grid",
          "isRoot": true,
          "content": [
            {},
            {},
            {}
          ]
        }
      }
    },
    {
      "id": "portfolio",
      "route": "/portofolio",
      "label": "Portofolio",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "rumahku.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Layanan",
                "href": "/layanan"
              },
              {
                "label": "Portofolio",
                "href": "/portofolio"
              },
              {
                "label": "Kontak",
                "href": "/kontak"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {}
          ]
        },
        "div#portfolio": {
          "builder": "grid",
          "isRoot": true,
          "content": [
            {},
            {},
            {}
          ]
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "contact",
      "route": "/kontak",
      "label": "Kontak",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "rumahku.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Layanan",
                "href": "/layanan"
              },
              {
                "label": "Portofolio",
                "href": "/portofolio"
              },
              {
                "label": "Kontak",
                "href": "/kontak"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {}
          ]
        },
        "div#contact": {
          "builder": "form",
          "isRoot": true,
          "content": {
            "config": {
              "id": "contact"
            },
            "schema": []
          }
        }
      }
    }
  ],
  "data": [
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycbyJh2YEJ6yN3AnOiQg1h-bxrDgV0spsEw6atTtRP7EYcMdKEUbnfxA36QcADn3RJYsiag/exec",
      "params": {
        "apiKey": "CMSJNQA242cYULo5e02AlNuoxrpyfM3lXQYN"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycbyJh2YEJ6yN3AnOiQg1h-bxrDgV0spsEw6atTtRP7EYcMdKEUbnfxA36QcADn3RJYsiag/exec",
      "params": {
        "apiKey": "CMSJNQA242cYULo5e02AlNuoxrpyfM3lXQYN"
      }
    }
  ],
  "wizard": {
    "answers": {
      "web-type": "profile",
      "web-name": "rumahku.com",
      "web-reason": "menjadikan situs ini dimana orang mengenal saya melalui karya architecture dan design interior dalam membuat sebuah hunian",
      "web-author": "Rini Amarti",
      "contact-email": "saya@rumahku.com",
      "contact-company": "Rumahku Studio",
      "address-jalan": "jl. matahari merah no.23 rt05/rw02",
      "address-propinsi": "12",
      "address-kota": "171",
      "address-kecamatan": "2037",
      "address-kelurahan": "27380",
      "address-kodepos": "16670",
      "confirmation": true,
      "detail-product": [
        {}
      ]
    },
    "generatedAt": "2026-12-17T23:33:31.126Z"
  }
};

function homepageRow(record, column) {
  if (!record || column === undefined || column === null) return "";
  const value = record[column];
  return value === undefined || value === null ? "" : value;
}

/** Same cache key HttpService._constructCacheKey() builds for a GET query. */
function homepageCacheKey(query) {
  const parts = Object.entries(query || {})
    .filter(([, value]) => value !== undefined && value !== null)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => key + "-" + String(value));
  return (parts.join("|") || "root") + "-get";
}

/**
 * Writes the build-time envelope into localStorage under the key HttpService asks
 * for. Must run BEFORE the HttpService instance is created: its constructor clears
 * the namespace when the expiry marker is missing or stale.
 */
function homepageSeed(seed) {
  if (!seed || !seed.prefix || !Array.isArray(seed.queries)) return;
  try {
    const ttl = (seed.ttlDays || 1) * 24 * 3600 * 1000;
    const now = Date.now();
    const marker = seed.prefix + ":expired-time";
    const known = Number(localStorage.getItem(marker) || 0);
    const fresh = known > now;
    if (!fresh) localStorage.setItem(marker, String(now + ttl));
    const expire = fresh ? known : now + ttl;
    seed.queries.forEach((entry) => {
      const key = seed.prefix + ":" + homepageCacheKey(entry.query);
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, JSON.stringify({ data: entry.envelope, expire }));
    });
  } catch (error) {
    console.warn("[homepage] seed skipped", error);
  }
}

/** The CMS sometimes echoes the header labels as data[0]; never treat that as a node. */
function homepageHeaderRow(row) {
  return String(homepageRow(row, "uid")) === "uid" || String(homepageRow(row, "component")) === "component";
}

function homepageAt(root, path) {
  let current = root;
  for (const segment of path || []) {
    if (current === null || current === undefined) return null;
    current = current[segment];
  }
  return current;
}

/** Patches the AST by uid: text → node.content, imageUrl → attrs.src, item → payload fields. */
function homepageApply(page, plan, rows) {
  const byUid = {};
  (rows || []).forEach((row) => {
    if (homepageHeaderRow(row)) return;
    const uid = String(homepageRow(row, "uid") || "").trim();
    if (uid) byUid[uid] = row;
  });
  (plan || []).forEach((entry) => {
    const row = byUid[entry.uid];
    if (!row) return;
    const target = homepageAt(page, entry.path);
    if (!target || typeof target !== "object") return;
    const text = String(homepageRow(row, "text"));
    const image = String(homepageRow(row, "imageUrl"));
    if (entry.kind === "item") {
      const fields = entry.fields || { name: "title", text: "description", image: "image" };
      const name = String(homepageRow(row, "name"));
      if (name !== "" && fields.name) target[fields.name] = name;
      if (text !== "" && fields.text) target[fields.text] = text;
      if (image !== "" && fields.image) target[fields.image] = image;
      return;
    }
    if (text !== "") target.content = text;
    if (image !== "") {
      target.attrs = target.attrs || {};
      target.attrs.src = image;
    }
  });
}

async function homepageHydrate(page, plan, http, query) {
  if (!http || !query || !Array.isArray(plan) || !plan.length) return;
  let payload;
  try {
    payload = await http.get(query);
  } catch (error) {
    console.warn("[homepage]", query.sheetName, error);
    return;
  }
  if (!payload || payload.success === false || !Array.isArray(payload.data)) return;
  // An empty sheet keeps the seed copy: an owner who cleared the sheet has
  // edited the site, it has not broken it.
  homepageApply(page, plan, payload.data);
}


const assets = {
  modules: {
  "@aio-ui/accordion": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/accordion.js"),
  "@aio-ui/animations": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/animations.js"),
  "@aio-ui/base": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/base.js"),
  "@aio-ui/core": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/core.js"),
  "@aio-ui/form": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form.js"),
  "@aio-ui/form/validation-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form/validation-adapter.js"),
  "@aio-ui/grid": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/grid.js"),
  "@aio-ui/http-service": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/http-service.js"),
  "@aio-ui/input": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/input.js"),
  "@aio-ui/menu": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/menu.js"),
  "@aio-ui/message": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/message.js"),
  "@aio-ui/router": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/router.js"),
  "@aio-ui/section": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/section.js"),
  "@aio-ui/theme": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme.js"),
  "@aio-ui/theme-default": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme-default.js")
  },
  // Stylesheets are linked in index.html; the registry reads the same specifiers
  // from the injected links, so this map stays empty on purpose.
  styles: {},
};

const registry = new ComponentRegistry(assets);
registry.register("accordion", () => ({ path: "@aio-ui/accordion" }));
registry.register("form", (data) => { const payload = data?.content ?? data; return { path: "@aio-ui/form", export: "FormBuilder", config: payload?.config, schema: payload?.schema ?? payload, modules: [{ id: "input", path: "@aio-ui/form", export: "inputFormAdapter" }, { id: "message", path: "@aio-ui/message", export: "messageFormAdapter" }, { id: "validation", path: "@aio-ui/form/validation-adapter", export: "validationFormAdapter" }] }; });
registry.register("grid", () => ({ path: "@aio-ui/grid" }));
registry.register("menu", () => ({ path: "@aio-ui/menu" }));
registry.register("message", () => ({ path: "@aio-ui/message" }));
registry.register("section", () => ({ path: "@aio-ui/section" }));
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSJNQA242cYULo5e02AlNuoxrpyfM3lXQYN"};
const HOMEPAGE_SEED = {"prefix":"aio:rumahku-com:0.3.4:2026-12-17T23:33:31.126Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSJNQA242cYULo5e02AlNuoxrpyfM3lXQYN"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"uid":"h-001","component":"menu","name":"menu"},{"uid":"h-002","name":"hero","content":"h-002-c001, h-002-c002, h-002-c003, h-002-c004, h-002-c005"},{"uid":"h-002-c001","name":"eyebrow","text":"Studio Arsitektur & Desain Interior"},{"uid":"h-002-c002","name":"title","text":"Merancang Ruang Hidup yang Hangat, Estetis, dan Bermakna"},{"uid":"h-002-c003","name":"description","text":"Bersama Rini Amarti di Rumahku Studio, kami membantu Anda mewujudkan hunian impian lewat perpaduan seni arsitektur dan tata ruang interior yang fungsional."},{"uid":"h-002-c004","name":"media"},{"uid":"h-002-c005","name":"actions","content":"h-002-c005-c001"},{"uid":"h-002-c005-c001","name":"action","text":"Lihat Portofolio"},{"uid":"h-003","name":"about","content":"h-003-c001, h-003-c002, h-003-c003"},{"uid":"h-003-c001","name":"title","text":"Tentang Rini Amarti & Rumahku Studio"},{"uid":"h-003-c002","name":"description","text":"Rumahku Studio lahir dari komitmen untuk menghadirkan hunian yang mencerminkan karakter pemiliknya. Setiap proyek dirancang dengan ketelitian arsitektural dan sensitivitas interior agar rumah menjadi tempat terbaik untuk beristirahat dan bertumbuh."},{"uid":"h-003-c003","name":"media"},{"uid":"h-004","name":"benefits","content":"h-004-c001, h-004-c002"},{"uid":"h-004-c001","name":"eyebrow","text":"Nilai Utama Kami"},{"uid":"h-004-c002","name":"benefits","content":"h-004-c002-c001, h-004-c002-c002, h-004-c002-c003"},{"uid":"h-004-c002-c001","name":"item","content":"h-004-c002-c001-c001, h-004-c002-c001-c002, h-004-c002-c001-c003"},{"uid":"h-004-c002-c001-c001","name":"title","text":"Desain Personalisasi"},{"uid":"h-004-c002-c001-c002","name":"description","text":"Rancangan yang dikustomisasi penuh sesuai gaya hidup, kebutuhan harian, dan preferensi estetika keluarga Anda."},{"uid":"h-004-c002-c001-c003","name":"media"},{"uid":"h-004-c002-c002","name":"item","content":"h-004-c002-c002-c001, h-004-c002-c002-c002, h-004-c002-c002-c003"},{"uid":"h-004-c002-c002-c001","name":"title","text":"Fungsional & Berkelanjutan"},{"uid":"h-004-c002-c002-c002","name":"description","text":"Memaksimalkan pencahayaan alami, sirkulasi udara yang baik, dan efisiensi ruang demi kenyamanan jangka panjang."},{"uid":"h-004-c002-c002-c003","name":"media"},{"uid":"h-004-c002-c003","name":"item","content":"h-004-c002-c003-c001, h-004-c002-c003-c002, h-004-c002-c003-c003"},{"uid":"h-004-c002-c003-c001","name":"title","text":"Pendampingan Menyeluruh"},{"uid":"h-004-c002-c003-c002","name":"description","text":"Mulai dari penyusunan konsep denah, visualisasi 3D, pemilihan material interior, hingga tahap realisasi."},{"uid":"h-004-c002-c003-c003","name":"media"},{"uid":"h-005","name":"faq","content":"h-005-c001, h-005-c002"},{"uid":"h-005-c001","name":"title","text":"Pertanyaan Umum"},{"uid":"h-005-c002","component":"accordion","name":"faq","content":"h-005-c002-gc001, h-005-c002-gc002, h-005-c002-gc003"},{"uid":"h-005-c002-gc001","component":"accordion","name":"Bagaimana langkah awal memulai proyek bersama Rumahku Studio?","text":"Kita akan memulai dengan konsultasi awal untuk membahas kebutuhan ruang, referensi desain, estimasi anggaran, dan jadwal pengerjaan."},{"uid":"h-005-c002-gc002","component":"accordion","name":"Apakah melayani renovasi hunian yang sudah ada?","text":"Ya, kami melayani proyek pembangunan hunian baru maupun renovasi tata ruang arsitektur dan interior rumah tinggal."},{"uid":"h-005-c002-gc003","component":"accordion","name":"Berapa lama proses perancangan desain berlangsung?","text":"Waktu pengerjaan umumnya memakan waktu 4 hingga 8 minggu tergantung pada luasan bangunan dan kompleksitas rancangan."},{"uid":"h-006","name":"cta","content":"h-006-c001, h-006-c002, h-006-c003"},{"uid":"h-006-c001","name":"title","text":"Mari Diskusikan Hunian Impian Anda"},{"uid":"h-006-c002","name":"description","text":"Konsultasikan gagasan dan rencana hunian Anda bersama arsitek Rini Amarti sekarang."},{"uid":"h-006-c003","name":"actions","content":"h-006-c003-c001"},{"uid":"h-006-c003-c001","name":"action","text":"Hubungi Kami"}],"fields":[{"title":"uid","type":"text"},{"title":"component","type":"text"},{"title":"name","type":"text"},{"title":"text","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"content","type":"textarea"},{"title":"timestamp","type":"text"}],"meta":{"totalItems":38,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:rumahku-com:0.3.4:2026-12-17T23:33:31.126Z";
const httpService = new HttpService({ url: PRESET.data[0].endpoint, cacheEnabled: true, cachePrefix: CACHE_PREFIX, cacheTtlDays: 1, delay: 0 });

const pages = Object.fromEntries(PRESET.pages.map((page) => [page.id, page.content]));

/**
 * The home page AST is already straight data in PRESET. The cache is seeded
 * first, so the read is a hit until TTL; a slow or failed source keeps the seed
 * copy embedded in the AST. Rows patch nodes by uid (no marker attributes).
 */
const HOMEPAGE_PAGE_ID = "home";
const homepagePlan = [
  {
    "uid": "h-001",
    "path": [
      "div#menu"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002",
    "path": [
      "section#hero"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c001",
    "path": [
      "section#hero",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c002",
    "path": [
      "section#hero",
      "content",
      "h1.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c003",
    "path": [
      "section#hero",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c004",
    "path": [
      "section#hero",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c005",
    "path": [
      "section#hero",
      "content",
      "div.actions"
    ],
    "kind": "node"
  },
  {
    "uid": "h-002-c005-c001",
    "path": [
      "section#hero",
      "content",
      "div.actions",
      "content",
      "a.action"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003",
    "path": [
      "section#about"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c001",
    "path": [
      "section#about",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c002",
    "path": [
      "section#about",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-003-c003",
    "path": [
      "section#about",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004",
    "path": [
      "section#benefits"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c001",
    "path": [
      "section#benefits",
      "content",
      "p.eyebrow"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c001-c001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c001-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c001-c003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      0,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c002-c001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c002-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c002-c003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      1,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c003-c001",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "h3.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c003-c002",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-004-c002-c003-c003",
    "path": [
      "section#benefits",
      "content",
      "div#benefits",
      "content",
      2,
      "article.item",
      "content",
      "img.media"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005",
    "path": [
      "section#faq"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c001",
    "path": [
      "section#faq",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c002",
    "path": [
      "section#faq",
      "content",
      "div#faq"
    ],
    "kind": "node"
  },
  {
    "uid": "h-005-c002-gc001",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "uid": "h-005-c002-gc002",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      1
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "uid": "h-005-c002-gc003",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      2
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "uid": "h-006",
    "path": [
      "section#cta"
    ],
    "kind": "node"
  },
  {
    "uid": "h-006-c001",
    "path": [
      "section#cta",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "uid": "h-006-c002",
    "path": [
      "section#cta",
      "content",
      "p.description"
    ],
    "kind": "node"
  },
  {
    "uid": "h-006-c003",
    "path": [
      "section#cta",
      "content",
      "div.actions"
    ],
    "kind": "node"
  },
  {
    "uid": "h-006-c003-c001",
    "path": [
      "section#cta",
      "content",
      "div.actions",
      "content",
      "a.action"
    ],
    "kind": "node"
  }
];
const homepageReady = homepageHydrate(pages[HOMEPAGE_PAGE_ID], homepagePlan, httpService, HOMEPAGE_QUERY);


/**
 * One page definition per route. A node's "builder" names the component the node IS —
 * it is not a dependency list, and a component mounted from an onCreated hook is
 * invisible to a content walk, so each page declares what it needs in "requires".
 * The page tree itself stays in source.pages; the definition owns the route contract.
 */
const pageDefinitions = [
  {
    "route": "home",
    "requires": [
      "accordion",
      "menu"
    ]
  },
  {
    "route": "services",
    "requires": [
      "grid",
      "menu",
      "section"
    ]
  },
  {
    "route": "portfolio",
    "requires": [
      "grid",
      "menu",
      "section"
    ]
  },
  {
    "route": "contact",
    "requires": [
      "form",
      "menu",
      "section"
    ]
  }
];

/**
 * A node carrying a builder name is either the component itself or a host box.
 *
 * Default: the component OWNS the element. The renderer builds the root for
 * isRoot: true and moves the key's id/classes/attrs onto it, so a generated page
 * carries no empty wrapper div per block. This is the same shape AioApp emits for
 * a page block.
 *
 * isRoot: false asks for a host: the renderer creates the key's element and the
 * bridge below mounts the component inside it. An onCreated hook also keeps the
 * host, because the hook was handed that element and owns its mount.
 */
function mount(owner) {
  if (Array.isArray(owner)) { owner.forEach(mount); return; }
  if (!owner || typeof owner !== "object") return;
  if (typeof owner.builder === "string") {
    if (owner.isRoot !== false && typeof owner.onCreated !== "function") {
      owner.isRoot = true;
      mount(owner.content);
      return;
    }
    const name = owner.builder;
    const host = owner.onCreated;
    owner.onCreated = (el, render, build) => {
      if (typeof host === "function") host(el, render, build);
      const child = build(name, owner);
      if (child && child !== el && !el.contains(child)) el.appendChild(child);
    };
    return;
  }
  for (const value of Object.values(owner)) mount(value);
}
PRESET.pages.forEach((page) => mount(page.content));

const app = new AioApp({
  container: document.querySelector("#app"),
  defaultRoute: PRESET.pages[0]?.id,
  theme: PRESET.theme,
  source: { pages },
});

pageDefinitions.forEach((definition) => app.registerPage(definition));

app
  .registerModule(registry)
  .registerModule(HashRouter)
  .registerModule(DOMRenderer)
  .registerModule(httpService)
  .registerModule(AnimationsService);

/**
 * One preload pass before the first paint.
 *
 * The registry skips a component that is already loading, so two routes rendering
 * close together can build the second route before the first preload resolves — a
 * form then arrives with no modules. The preset already names every word a page
 * needs, so load that closed set once, in one call, before any route renders.
 */
const requiredComponents = [...new Set(pageDefinitions.flatMap((definition) => definition.requires))];
await registry.load(requiredComponents);
await homepageReady;

document.addEventListener("click", (event) => {
  const target = event.target;
  const anchor = target instanceof Element ? target.closest("a[href]") : null;
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//")) return;
  event.preventDefault();
  location.hash = href;
});

await app.render();
