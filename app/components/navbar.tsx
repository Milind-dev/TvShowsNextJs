// import Link from "next/link";
// import {
//   dashboard,
//   scheduled,
//   scheduledCountryUS,
// } from "../constant/apiConstant";

// export const Navbar = () => {
//   return (
//     <nav className="bg-indigo-400 h-16 flex justify-between items-center px-6">
//       <Link href="/">Home</Link>

//       <div className="flex gap-6">
//         {/*   <Link href="/dashboard">Dashboard</Link>
//         <Link href="/scheduled">TV Shows</Link>
//         <Link href="/scheduled?country=US">US Shows</Link> */}
//         <Link href="/">Home</Link>

//         <div className="flex gap-6">
//           <Link href={dashboard}>Dashboard</Link>
//           <Link href={scheduled}>TV Shows</Link>
//           <Link href={scheduledCountryUS}>US Shows</Link>
//         </div>
//       </div>
//     </nav>
//   );
// };

import Link from "next/link";
import {
  dashboard,
  scheduled,
  scheduledCountryUS,
} from "../constant/apiConstant";

export const Navbar = () => {
  return (
    <nav className="bg-indigo-400 h-16 flex justify-between items-center px-6">
      <Link href="/" className="text-white font-bold">
        Home
      </Link>

      <div className="flex gap-6 text-white">
        <Link href={dashboard}>Dashboard</Link>
        <Link href={scheduled}>TV Shows</Link>
        <Link href={scheduledCountryUS}>US Shows</Link>
      </div>
    </nav>
  );
};
