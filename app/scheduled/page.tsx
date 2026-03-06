import getSchedule from "../api/scheduled/page";

type PageProps = {
  searchParams: {
    country?: string;
  };
};

export default async function Page({ searchParams }: PageProps) {
  const data = await getSchedule(searchParams.country);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">TV Shows</h1>

      {data.map((item) => (
        <div key={item.id} className="border p-4 mb-3">
          <h2 className="font-semibold">{item.show.name}</h2>
          <p>Episode: {item.name}</p>
          <p>Date: {item.airdate}</p>
        </div>
      ))}
    </div>
  );
}
