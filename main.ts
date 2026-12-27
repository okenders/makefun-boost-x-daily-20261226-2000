export const posts: string[] = JSON.parse(await Deno.readTextFile(new URL("./POSTS.json", import.meta.url)));
console.log(posts.join("\n"));


