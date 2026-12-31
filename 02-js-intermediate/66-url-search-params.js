
const url = new URL("https://example.com/products?category=mobile&page=2");

console.log("Full URL:", url.href);
console.log("Protocol:", url.protocol);
console.log("Hostname:", url.hostname);
console.log("Pathname:", url.pathname);
console.log("Search:", url.search);
console.log("Category:", url.searchParams.get("category"));
console.log("Page:", url.searchParams.get("page"));


const params = new URLSearchParams();

params.append("name", "Anand");
params.append("role", "Developer");
params.append("city", "Jaipur");

console.log("Parameters:", params.toString());


params.set("city", "Delhi");

console.log("Updated City:", params.get("city"));

params.delete("role");

console.log("After Delete:", params.toString());


const searchParams = new URLSearchParams(
    "category=mobile&page=2&sort=price"
);

for (const [key, value] of searchParams) {
    console.log(key, ":", value);
}


const productURL = new URL("https://example.com/products");

productURL.searchParams.set("category", "laptop");
productURL.searchParams.set("price", "50000");

console.log("Final URL:", productURL.href);
