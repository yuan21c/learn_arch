const CACHE_NAME = "arch-handbook-v3";
const CACHE_PREFIX = "arch-handbook-";
const SCOPE_URL = new URL(self.registration.scope);
const SCOPE_PATH = SCOPE_URL.pathname;

const CORE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./fonts/FZSSK.TTF",
  "./fonts/MesloLGS-LXGW-WenKai-Regular.ttf",
  "./fonts/MesloLGS NF Regular.ttf",
  "./fonts/FZXBS_GBK.ttf",
  "./search/index.html",
  "./search/search-index.js",
  "./search/swiper.min.js",
  "./search/swiper.min.css",
  "./highlight.min.js",
  "./highlight.min.css"
];

const STATIC_DESTINATIONS = new Set([
  "audio",
  "font",
  "image",
  "manifest",
  "script",
  "style",
  "track",
  "worker"
]);

function isInScope(url) {
  return url.origin === SCOPE_URL.origin && url.pathname.startsWith(SCOPE_PATH);
}

function isStaticResource(request, url) {
  if (STATIC_DESTINATIONS.has(request.destination)) {
    return true;
  }

  return /\.(?:avif|css|gif|ico|jpe?g|js|mjs|otf|png|svg|ttf|wasm|webmanifest|webp|woff2?)$/i.test(url.pathname);
}

function isCacheableResponse(response) {
  return Boolean(response && response.status === 200 && response.type === "basic");
}

async function storeResponse(cache, request, response) {
  if (isCacheableResponse(response)) {
    try {
      await cache.put(request, response.clone());
    } catch (error) {
      console.warn("[SW] 缓存响应失败，继续返回网络响应:", error);
    }
  }
  return response;
}

function offlineResponse(resourceType) {
  const message = resourceType === "page"
    ? "当前页面尚未缓存，离线状态下无法打开。请联网访问一次后再试。"
    : "该资源尚未缓存，当前离线状态下无法加载。";

  return new Response(message, {
    status: 503,
    statusText: "Service Unavailable",
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

// Install：预缓存核心资源；核心资源预缓存失败时不阻止 Service Worker 安装。
self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      await cache.addAll(CORE_URLS);
    } catch (error) {
      console.warn("[SW] 核心资源预缓存失败，继续安装:", error);
    }
    await self.skipWaiting();
  })());
});

// Activate：只清理本项目命名空间中的旧缓存。
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

// Fetch：HTML 导航使用 network-first；静态资源使用 cache-first。
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (!isInScope(url)) return;

  const isNavigation = request.mode === "navigate";
  const isStatic = isStaticResource(request, url);

  // 不缓存 API、动态数据等非导航且非静态资源的请求。
  if (!isNavigation && !isStatic) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    if (isNavigation) {
      try {
        const response = await fetch(request);
        return await storeResponse(cache, request, response);
      } catch (error) {
        const cached = await cache.match(request);
        return cached || offlineResponse("page");
      }
    }

    const cached = await cache.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      return await storeResponse(cache, request, response);
    } catch (error) {
      return offlineResponse("resource");
    }
  })());
});
