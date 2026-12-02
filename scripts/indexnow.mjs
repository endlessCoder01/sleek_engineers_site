// Notify IndexNow (Bing, Yandex, etc.) that site URLs were added or changed.
// Run AFTER the site is deployed, so the key file and new content are live:
//   npm run indexnow                 -> submits every page in the sitemap
//   npm run indexnow -- /services    -> submits only the given paths

const host = "www.sleekengineering.co.zw";
const key = "7190b2d023b69834d4fb71fce6433d1c"; // must match public/<key>.txt
const allPaths = ["/", "/about", "/services", "/work", "/contact"];

const paths = process.argv.slice(2);
const urlList = (paths.length ? paths : allPaths).map(
  (p) => new URL(p, `https://${host}`).toString(),
);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `https://${host}/${key}.txt`,
    urlList,
  }),
});

console.log(`IndexNow responded ${res.status} ${res.statusText} for:`);
urlList.forEach((u) => console.log(`  ${u}`));
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
