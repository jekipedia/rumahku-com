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
  "colorTheme": "Violaris",
  "site": {
    "name": "rumahku.com",
    "locale": "id",
    "tagline": "Wujudkan hunian impian dengan sentuhan arsitektur dan desain interior personal.",
    "seo": {
      "title": "Rumahku Studio | Arsitektur & Desain Interior oleh Rini Amarti",
      "description": "Portofolio arsitektur dan desain interior hunian elegan, fungsional, dan bernilai estetika tinggi oleh Rini Amarti.",
      "keywords": [
        "arsitektur hunian",
        "desain interior",
        "arsitek rumah",
        "Rini Amarti",
        "Rumahku Studio",
        "renovasi rumah"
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
          "content": []
        },
        "section#hero": {
          "content": {
            "p.eyebrow": {
              "attrs": {
                "data-bind": "Eyebrow"
              },
              "content": ""
            },
            "h1.title": {
              "attrs": {
                "data-bind": "Title"
              },
              "content": "hero"
            },
            "p.description": {
              "attrs": {
                "data-bind": "Description"
              },
              "content": ""
            },
            "img.media": {
              "attrs": {
                "src": "",
                "alt": "",
                "loading": "lazy",
                "data-bind-src": "Image"
              }
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "",
                    "data-bind-href": "CTA URL",
                    "data-bind": "CTA Label"
                  },
                  "content": ""
                }
              }
            }
          }
        },
        "section#about": {
          "content": {
            "h2.title": {
              "attrs": {
                "data-bind": "Title"
              },
              "content": "about"
            },
            "p.description": {
              "attrs": {
                "data-bind": "Description"
              },
              "content": ""
            },
            "img.media": {
              "attrs": {
                "src": "",
                "alt": "",
                "loading": "lazy",
                "data-bind-src": "Image"
              }
            }
          }
        },
        "div#benefits": {
          "content": [
            {
              "article.item": {
                "content": {
                  "h3.title": {
                    "attrs": {
                      "data-bind": "Title"
                    },
                    "content": "benefits"
                  },
                  "p.description": {
                    "attrs": {
                      "data-bind": "Description"
                    },
                    "content": ""
                  },
                  "img.media": {
                    "attrs": {
                      "src": "",
                      "alt": "",
                      "loading": "lazy",
                      "data-bind-src": "Image"
                    }
                  }
                }
              }
            }
          ]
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
              "title": "faq",
              "description": ""
            }
          ]
        },
        "section#cta": {
          "content": {
            "h2.title": {
              "attrs": {
                "data-bind": "Title"
              },
              "content": "cta"
            },
            "p.description": {
              "attrs": {
                "data-bind": "Description"
              },
              "content": ""
            },
            "div.actions": {
              "content": {
                "a.action": {
                  "attrs": {
                    "href": "",
                    "data-bind-href": "CTA URL",
                    "data-bind": "CTA Label"
                  },
                  "content": ""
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
          "content": []
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": []
        },
        "div#services": {
          "builder": "grid",
          "isRoot": true,
          "content": []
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
          "content": []
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": []
        },
        "div#portfolio": {
          "builder": "grid",
          "isRoot": true,
          "content": []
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
          "content": []
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": []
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
      "endpoint": "https://script.google.com/macros/s/AKfycbyjZnEvrHqIKshb0U6L9JAHqvwL9GzY4f3DucpZKjEOxa5d7yU9L4ijLGAT6aMLKXMn-g/exec",
      "params": {
        "apiKey": "CMSDBpTwZ5X4mUdtR5k0ocluiiplR2o0YM3W"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycbyjZnEvrHqIKshb0U6L9JAHqvwL9GzY4f3DucpZKjEOxa5d7yU9L4ijLGAT6aMLKXMn-g/exec",
      "params": {
        "apiKey": "CMSDBpTwZ5X4mUdtR5k0ocluiiplR2o0YM3W"
      }
    }
  ],
  "homepage": {
    "blueprint": {
      "id": "home",
      "route": "/",
      "sections": [
        {
          "id": "hero",
          "selector": "hero.split",
          "bindings": {
            "eyebrow": "Eyebrow",
            "title": "Title",
            "description": "Description",
            "media": "Image",
            "actions": {
              "label": "CTA Label",
              "url": "CTA URL"
            }
          }
        },
        {
          "id": "about",
          "selector": "about.image-right",
          "bindings": {
            "title": "Title",
            "description": "Description",
            "media": "Image"
          }
        },
        {
          "id": "benefits",
          "selector": "benefits.grid",
          "bindings": {
            "title": "Title",
            "description": "Description",
            "media": "Image"
          }
        },
        {
          "id": "faq",
          "selector": "faq.accordion",
          "config": {
            "appearance": "compact",
            "autoClose": true
          },
          "bindings": {
            "title": "Title",
            "description": "Description"
          }
        },
        {
          "id": "cta",
          "selector": "cta.banner",
          "bindings": {
            "title": "Title",
            "description": "Description",
            "actions": {
              "label": "CTA Label",
              "url": "CTA URL"
            }
          }
        }
      ]
    },
    "content": {
      "hero": {
        "Eyebrow": "Studio Arsitektur & Interior",
        "Title": "Menciptakan Ruang Hidup yang Hangat, Elegan, dan Fungsional",
        "Description": "Selamat datang di Rumahku Studio. Bersama Rini Amarti, kami merancang hunian yang mencerminkan karakter unik dan kenyamanan keluarga Anda.",
        "Image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        "CTA Label": "Konsultasi Desain",
        "CTA URL": "mailto:saya@rumahku.com"
      },
      "about": {
        "Title": "Tentang Rini Amarti & Rumahku Studio",
        "Description": "Berbekal dedikasi di bidang arsitektur dan interior, Rini Amarti mendirikan Rumahku Studio untuk menjembatani visi pemilik rumah dengan karya arsitektur kontemporer yang estetik dan berkelanjutan. Setiap garis desain dirancang teliti demi kenyamanan maksimal para penghuninya.",
        "Image": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
      },
      "benefits": [
        {
          "Title": "Desain Berpusat pada Personalitas",
          "Description": "Setiap rancangan rumah disesuaikan dengan ritme harian, kebiasaan, dan preferensi gaya hidup Anda.",
          "Image": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
        },
        {
          "Title": "Optimalisasi Ruang & Pencahayaan",
          "Description": "Memaksimalkan sirkulasi udara alami dan pencahayaan matahari agar hunian senantiasa segar dan hemat energi.",
          "Image": "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=80"
        },
        {
          "Title": "Pendampingan Menyeluruh",
          "Description": "Mulai dari sketsa konsep, visualisasi 3D, hingga pemilihan material interior terbaik untuk hasil akhir presisi.",
          "Image": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80"
        }
      ],
      "faq": [
        {
          "Title": "Bagaimana alur awal proses konsultasi desain?",
          "Description": "Kami memulai dengan sesi diskusi untuk memahami kebutuhan ruang, gaya yang diinginkan, serta anggaran proyek sebelum masuk ke tahap sketsa denah dan konsep."
        },
        {
          "Title": "Apakah melayani renovasi interior saja tanpa bangun dari nol?",
          "Description": "Ya, kami melayani proyek desain interior parsial, renovasi tata ruang, maupun perancangan rumah tinggal secara menyeluruh."
        },
        {
          "Title": "Apakah bisa melayani klien di luar kota?",
          "Description": "Tentu saja, kami menyediakan layanan konsultasi dan perancangan desain secara daring dengan dokumentasi teknis yang lengkap dan jelas."
        }
      ],
      "cta": {
        "Title": "Siap Membangun Rumah Idaman Anda?",
        "Description": "Diskusikan rencana dan inspirasi hunian Anda bersama kami hari ini.",
        "CTA Label": "Hubungi Rini Amarti",
        "CTA URL": "mailto:saya@rumahku.com"
      }
    }
  },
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
    "generatedAt": "2026-12-16T19:57:24.237Z"
  }
};

function homepageKey(column) {
  const parts = String(column).trim().split(/[^A-Za-z0-9]+/).filter(Boolean);
  return (parts[0] || "").toLowerCase() + parts.slice(1)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join("");
}

function homepageRow(record, column) {
  if (!record || column === undefined || column === null) return "";
  const key = homepageKey(column);
  const value = record[key] !== undefined ? record[key] : record[column];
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

function homepagePublished(row) {
  const value = homepageRow(row, "Published");
  return value === true || value === 1 || /^(true|1)$/i.test(String(value));
}

/** Rows of the one sheet grouped by their Selector value (hero.split, faq.accordion). */
function homepageGroup(rows) {
  const groups = {};
  rows.forEach((row) => {
    const selector = String(homepageRow(row, "Selector") || "").trim();
    if (!selector) return;
    (groups[selector] || (groups[selector] = [])).push(row);
  });
  return groups;
}

function homepageSelect(entry, rows) {
  const filter = entry.filter || null;
  const selected = rows.filter((row) => !filter || Object.keys(filter).every((column) => {
    if (column === "Published" && filter[column] === true) return homepagePublished(row);
    return String(homepageRow(row, column)) === String(filter[column]);
  }));
  // Item order comes from the Item column, never from the sheet's row order.
  return selected.slice().sort((left, right) =>
    Number(homepageRow(left, "Item") || 0) - Number(homepageRow(right, "Item") || 0));
}

/**
 * True when every cell the record carries repeats its own column title — the CMS
 * answered the header row as data. Measured on the 2026-12-09 live run: the singleton
 * `homepage_hero` table came back as [labels, row] while the collection
 * `homepage_faq` came back clean, and a label row bound as content renders the word
 * "Title" where a hero title belongs.
 *
 * The walk runs over the record's own keys, not the field list: the CMS omits empty
 * cells, so a label row can arrive as a subset of the columns. One unknown or
 * mismatched key means this is content, not a header.
 */
function homepageHeaderRow(record, fields) {
  if (!record || !Array.isArray(fields) || !fields.length) return false;
  const titles = {};
  fields.forEach((field) => {
    const title = field && field.title !== undefined ? field.title : undefined;
    if (title === undefined || title === null || title === "") return;
    titles[homepageKey(title)] = title;
  });
  const keys = Object.keys(record);
  if (!keys.length) return false;
  let matched = 0;
  for (const key of keys) {
    const title = titles[key];
    if (title === undefined) return false;
    if (String(record[key]) !== String(title)) return false;
    matched++;
  }
  return matched > 0;
}

function homepageBind(node, row) {
  if (Array.isArray(node)) { node.forEach((child) => homepageBind(child, row)); return; }
  if (!node || typeof node !== "object") return;
  const attrs = node.attrs;
  if (attrs && typeof attrs === "object") {
    if (typeof attrs["data-bind"] === "string") node.content = homepageRow(row, attrs["data-bind"]);
    Object.keys(attrs).forEach((key) => {
      if (key.indexOf("data-bind-") === 0) attrs[key.slice(10)] = homepageRow(row, attrs[key]);
    });
  }
  Object.values(node).forEach((value) => homepageBind(value, row));
}

function homepagePayload(row, fields) {
  const out = {};
  Object.keys(fields || {}).forEach((field) => { out[field] = homepageRow(row, fields[field]); });
  return out;
}

function homepageUpdate(entry, node, rows) {
  if (!node) return;
  if (entry.type === "record") { homepageBind(node, rows[0] || {}); return; }
  if (entry.type === "builder") { node.content = rows.map((row) => homepagePayload(row, entry.fields)); return; }
  const template = entry.item || (Array.isArray(node.content) ? node.content[0] : null);
  if (!template) return;
  node.content = rows.map((row) => {
    const item = JSON.parse(JSON.stringify(template));
    homepageBind(item, row);
    return item;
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
  const live = payload.data.filter((record) => !homepageHeaderRow(record, payload.fields));
  const groups = homepageGroup(live);
  plan.forEach((entry) => {
    const rows = homepageSelect(entry, groups[entry.selector] || []);
    // An empty section keeps the seed copy: an owner who cleared a section has
    // edited the site, it has not broken it.
    if (rows.length) homepageUpdate(entry, page[entry.root], rows);
  });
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
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSDBpTwZ5X4mUdtR5k0ocluiiplR2o0YM3W"};
const HOMEPAGE_SEED = {"prefix":"aio:rumahku-com:0.3.4:2026-12-16T19:57:24.237Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSDBpTwZ5X4mUdtR5k0ocluiiplR2o0YM3W"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"uuid":"rumahku-com-hero-001","key":"rumahku-com:hero:1","selector":"hero.split","order":1,"item":1,"eyebrow":"Studio Arsitektur & Interior","title":"Menciptakan Ruang Hidup yang Hangat, Elegan, dan Fungsional","description":"Selamat datang di Rumahku Studio. Bersama Rini Amarti, kami merancang hunian yang mencerminkan karakter unik dan kenyamanan keluarga Anda.","image":"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80","ctaLabel":"Konsultasi Desain","ctaUrl":"mailto:saya@rumahku.com"},{"uuid":"rumahku-com-about-001","key":"rumahku-com:about:1","selector":"about.image-right","order":2,"item":1,"title":"Tentang Rini Amarti & Rumahku Studio","description":"Berbekal dedikasi di bidang arsitektur dan interior, Rini Amarti mendirikan Rumahku Studio untuk menjembatani visi pemilik rumah dengan karya arsitektur kontemporer yang estetik dan berkelanjutan. Setiap garis desain dirancang teliti demi kenyamanan maksimal para penghuninya.","image":"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"},{"uuid":"rumahku-com-benefits-001","key":"rumahku-com:benefits:1","selector":"benefits.grid","order":3,"item":1,"published":true,"title":"Desain Berpusat pada Personalitas","description":"Setiap rancangan rumah disesuaikan dengan ritme harian, kebiasaan, dan preferensi gaya hidup Anda.","image":"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"},{"uuid":"rumahku-com-benefits-002","key":"rumahku-com:benefits:2","selector":"benefits.grid","order":3,"item":2,"published":true,"title":"Optimalisasi Ruang & Pencahayaan","description":"Memaksimalkan sirkulasi udara alami dan pencahayaan matahari agar hunian senantiasa segar dan hemat energi.","image":"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=80"},{"uuid":"rumahku-com-benefits-003","key":"rumahku-com:benefits:3","selector":"benefits.grid","order":3,"item":3,"published":true,"title":"Pendampingan Menyeluruh","description":"Mulai dari sketsa konsep, visualisasi 3D, hingga pemilihan material interior terbaik untuk hasil akhir presisi.","image":"https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80"},{"uuid":"rumahku-com-faq-001","key":"rumahku-com:faq:1","selector":"faq.accordion","order":4,"item":1,"published":true,"title":"Bagaimana alur awal proses konsultasi desain?","description":"Kami memulai dengan sesi diskusi untuk memahami kebutuhan ruang, gaya yang diinginkan, serta anggaran proyek sebelum masuk ke tahap sketsa denah dan konsep."},{"uuid":"rumahku-com-faq-002","key":"rumahku-com:faq:2","selector":"faq.accordion","order":4,"item":2,"published":true,"title":"Apakah melayani renovasi interior saja tanpa bangun dari nol?","description":"Ya, kami melayani proyek desain interior parsial, renovasi tata ruang, maupun perancangan rumah tinggal secara menyeluruh."},{"uuid":"rumahku-com-faq-003","key":"rumahku-com:faq:3","selector":"faq.accordion","order":4,"item":3,"published":true,"title":"Apakah bisa melayani klien di luar kota?","description":"Tentu saja, kami menyediakan layanan konsultasi dan perancangan desain secara daring dengan dokumentasi teknis yang lengkap dan jelas."},{"uuid":"rumahku-com-cta-001","key":"rumahku-com:cta:1","selector":"cta.banner","order":5,"item":1,"title":"Siap Membangun Rumah Idaman Anda?","description":"Diskusikan rencana dan inspirasi hunian Anda bersama kami hari ini.","ctaLabel":"Hubungi Rini Amarti","ctaUrl":"mailto:saya@rumahku.com"}],"fields":[{"title":"UUID","type":"text"},{"title":"Key","type":"text"},{"title":"Selector","type":"text"},{"title":"Order","type":"number"},{"title":"Item","type":"number"},{"title":"Published","type":"checkbox"},{"title":"Target","type":"text"},{"title":"Eyebrow","type":"text"},{"title":"Title","type":"text"},{"title":"Description","type":"textarea"},{"title":"Image","type":"url"},{"title":"Value","type":"text"},{"title":"CTA Label","type":"text"},{"title":"CTA URL","type":"url"}],"meta":{"totalItems":9,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:rumahku-com:0.3.4:2026-12-16T19:57:24.237Z";
const httpService = new HttpService({ url: PRESET.data[0].endpoint, cacheEnabled: true, cachePrefix: CACHE_PREFIX, cacheTtlDays: 1, delay: 0 });

const pages = Object.fromEntries(PRESET.pages.map((page) => [page.id, page.content]));

/**
 * The homepage page is the blueprint's page, compiled by the engine: the AST
 * replaces the hand written one at the same route, so a CMS title edit reaches a
 * node that exists. The cache is seeded first, so the read is a hit until TTL;
 * a slow or failed source keeps the seed copy embedded in the AST.
 */
const homepagePage = {
  "section#hero": {
    "content": {
      "p.eyebrow": {
        "attrs": {
          "data-bind": "Eyebrow"
        },
        "content": "Studio Arsitektur & Interior"
      },
      "h1.title": {
        "attrs": {
          "data-bind": "Title"
        },
        "content": "Menciptakan Ruang Hidup yang Hangat, Elegan, dan Fungsional"
      },
      "p.description": {
        "attrs": {
          "data-bind": "Description"
        },
        "content": "Selamat datang di Rumahku Studio. Bersama Rini Amarti, kami merancang hunian yang mencerminkan karakter unik dan kenyamanan keluarga Anda."
      },
      "img.media": {
        "attrs": {
          "src": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
          "alt": "",
          "loading": "lazy",
          "data-bind-src": "Image"
        }
      },
      "div.actions": {
        "content": {
          "a.action": {
            "attrs": {
              "href": "mailto:saya@rumahku.com",
              "data-bind-href": "CTA URL",
              "data-bind": "CTA Label"
            },
            "content": "Konsultasi Desain"
          }
        }
      }
    }
  },
  "section#about": {
    "content": {
      "h2.title": {
        "attrs": {
          "data-bind": "Title"
        },
        "content": "Tentang Rini Amarti & Rumahku Studio"
      },
      "p.description": {
        "attrs": {
          "data-bind": "Description"
        },
        "content": "Berbekal dedikasi di bidang arsitektur dan interior, Rini Amarti mendirikan Rumahku Studio untuk menjembatani visi pemilik rumah dengan karya arsitektur kontemporer yang estetik dan berkelanjutan. Setiap garis desain dirancang teliti demi kenyamanan maksimal para penghuninya."
      },
      "img.media": {
        "attrs": {
          "src": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
          "alt": "",
          "loading": "lazy",
          "data-bind-src": "Image"
        }
      }
    }
  },
  "div#benefits": {
    "content": [
      {
        "article.item": {
          "content": {
            "h3.title": {
              "attrs": {
                "data-bind": "Title"
              },
              "content": "Desain Berpusat pada Personalitas"
            },
            "p.description": {
              "attrs": {
                "data-bind": "Description"
              },
              "content": "Setiap rancangan rumah disesuaikan dengan ritme harian, kebiasaan, dan preferensi gaya hidup Anda."
            },
            "img.media": {
              "attrs": {
                "src": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
                "alt": "",
                "loading": "lazy",
                "data-bind-src": "Image"
              }
            }
          }
        }
      },
      {
        "article.item": {
          "content": {
            "h3.title": {
              "attrs": {
                "data-bind": "Title"
              },
              "content": "Optimalisasi Ruang & Pencahayaan"
            },
            "p.description": {
              "attrs": {
                "data-bind": "Description"
              },
              "content": "Memaksimalkan sirkulasi udara alami dan pencahayaan matahari agar hunian senantiasa segar dan hemat energi."
            },
            "img.media": {
              "attrs": {
                "src": "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=80",
                "alt": "",
                "loading": "lazy",
                "data-bind-src": "Image"
              }
            }
          }
        }
      },
      {
        "article.item": {
          "content": {
            "h3.title": {
              "attrs": {
                "data-bind": "Title"
              },
              "content": "Pendampingan Menyeluruh"
            },
            "p.description": {
              "attrs": {
                "data-bind": "Description"
              },
              "content": "Mulai dari sketsa konsep, visualisasi 3D, hingga pemilihan material interior terbaik untuk hasil akhir presisi."
            },
            "img.media": {
              "attrs": {
                "src": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80",
                "alt": "",
                "loading": "lazy",
                "data-bind-src": "Image"
              }
            }
          }
        }
      }
    ]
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
        "title": "Bagaimana alur awal proses konsultasi desain?",
        "description": "Kami memulai dengan sesi diskusi untuk memahami kebutuhan ruang, gaya yang diinginkan, serta anggaran proyek sebelum masuk ke tahap sketsa denah dan konsep."
      },
      {
        "title": "Apakah melayani renovasi interior saja tanpa bangun dari nol?",
        "description": "Ya, kami melayani proyek desain interior parsial, renovasi tata ruang, maupun perancangan rumah tinggal secara menyeluruh."
      },
      {
        "title": "Apakah bisa melayani klien di luar kota?",
        "description": "Tentu saja, kami menyediakan layanan konsultasi dan perancangan desain secara daring dengan dokumentasi teknis yang lengkap dan jelas."
      }
    ]
  },
  "section#cta": {
    "content": {
      "h2.title": {
        "attrs": {
          "data-bind": "Title"
        },
        "content": "Siap Membangun Rumah Idaman Anda?"
      },
      "p.description": {
        "attrs": {
          "data-bind": "Description"
        },
        "content": "Diskusikan rencana dan inspirasi hunian Anda bersama kami hari ini."
      },
      "div.actions": {
        "content": {
          "a.action": {
            "attrs": {
              "href": "mailto:saya@rumahku.com",
              "data-bind-href": "CTA URL",
              "data-bind": "CTA Label"
            },
            "content": "Hubungi Rini Amarti"
          }
        }
      }
    }
  }
};
const homepagePlan = [
  {
    "root": "section#hero",
    "selector": "hero.split",
    "sheet": "homepage",
    "order": 1,
    "filter": null,
    "type": "record"
  },
  {
    "root": "section#about",
    "selector": "about.image-right",
    "sheet": "homepage",
    "order": 2,
    "filter": null,
    "type": "record"
  },
  {
    "root": "div#benefits",
    "selector": "benefits.grid",
    "sheet": "homepage",
    "order": 3,
    "filter": {
      "Published": true
    },
    "type": "list",
    "item": {
      "article.item": {
        "content": {
          "h3.title": {
            "attrs": {
              "data-bind": "Title"
            },
            "content": ""
          },
          "p.description": {
            "attrs": {
              "data-bind": "Description"
            },
            "content": ""
          },
          "img.media": {
            "attrs": {
              "src": "",
              "alt": "",
              "loading": "lazy",
              "data-bind-src": "Image"
            }
          }
        }
      }
    }
  },
  {
    "root": "div#faq",
    "selector": "faq.accordion",
    "sheet": "homepage",
    "order": 4,
    "filter": {
      "Published": true
    },
    "type": "builder",
    "fields": {
      "title": "Title",
      "description": "Description"
    }
  },
  {
    "root": "section#cta",
    "selector": "cta.banner",
    "sheet": "homepage",
    "order": 5,
    "filter": null,
    "type": "record"
  }
];
PRESET.pages.forEach((page) => {
  if (page.route === PRESET.homepage.blueprint.route) pages[page.id] = homepagePage;
});
const homepageReady = homepageHydrate(homepagePage, homepagePlan, httpService, HOMEPAGE_QUERY);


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
      "accordion"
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
