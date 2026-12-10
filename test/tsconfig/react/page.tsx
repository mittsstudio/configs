import { setTitle } from "./title.ts";

export default function Page({ title }: { title: string }) {
  return <h1 onClick={() => setTitle(title)}>{title}</h1>;
}
