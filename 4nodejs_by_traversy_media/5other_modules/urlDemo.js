import url, { fileURLToPath } from "url";

const urlString = 'https://www.google.com/search?q=hello+world';

// URL object
const urlobject = new URL(urlString);

console.log(urlobject);

// format()

console.log(url.format(urlobject));

// import.meta.url - file URL
console.log(import.meta.url);

// fileURLToPath()
console.log(url.fileURLToPath(import.meta.url));

const params = new URLSearchParams(urlobject.search);
console.log(params.get('q'));
params.append('limit', '5');
console.log(params);
params.delete('limit');
console.log(params);