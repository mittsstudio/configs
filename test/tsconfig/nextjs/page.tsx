export default function Page({ title }: { title: string }) {
  return <h1 onClick={() => document.title = title}>{title}</h1>;
}
