/* type Show = {
  id: number;
  name: string;
};

type ScheduleItem = {
  id: number;
  name: string;
  airdate: string;
  show: Show;
};

async function getSchedule(country?: string): Promise<ScheduleItem[]> {
  const url = country
    ? `https://api.tvmaze.com/schedule?country=${country}`
    : `https://api.tvmaze.com/schedule`;

  const res = await fetch(url);
 
  if (!res.ok) {
    throw new Error("Failed to fetch schedule");
  }

  return res.json();
}
 */

type Show = {
  id: number;
  name: string;
};

type ScheduleItem = {
  id: number;
  name: string;
  airdate: string;
  show: Show;
};

export default async function getSchedule(
  country?: string,
): Promise<ScheduleItem[]> {
  const url = country
    ? `https://api.tvmaze.com/schedule?country=${country}`
    : `https://api.tvmaze.com/schedule`;

    
  const res = await fetch(url); 

  if (!res.ok) {
    throw new Error("Failed to fetch schedule");
  }

  return res.json();
}
