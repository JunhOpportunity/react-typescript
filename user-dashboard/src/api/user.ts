
export async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");

  if(!res.ok) {
    throw new Error("조회 실패");
  }

  return res.json();
}