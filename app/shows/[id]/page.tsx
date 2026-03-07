import { notFound } from "next/navigation";

type Show = {
  id: number;
  name: string;
  language: string;
  genres: string[];
  summary: string;
  // image?: {
  //   medium: string;
  // };
};

async function getShow(id: string): Promise<Show> {
  const res = await fetch(`https://api.tvmaze.com/shows/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    notFound();
  }

  return res.json();
}

export default async function Page({ params }: { params: { id: string } }) {
  const show = await getShow(params.id);
  console.log("11111111111 ======== ", params);

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{show.name}</h1>

      {/* {show.image && (
        <img src={show.image.medium} alt={show.name} className="mb-4 rounded" />
      )} */}

      <p>
        <strong>Language:</strong> {show.language}
      </p>

      <p className="mt-2">
        <strong>Genres:</strong> {show.genres.join(", ")}
      </p>

      <div
        className="mt-4"
        dangerouslySetInnerHTML={{
          __html: show.summary,
        }}
      />
    </div>
  );
}
