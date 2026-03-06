import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="relative bg-[#0b0b3b] text-gray-300 py-10">
      {/* Absolute element */}
      <div className="absolute top-4 right-6 text-green-400">Footer Top</div>

      <div className="max-w-6xl mx-auto grid  md:grid-cols-4 gap-8 px-6">
        <div>
          <h3 className="text-green-400 font-semibold mb-4">Newsletter</h3>
          <ul className="space-y-2">
            <li>Wanna be a team member?</li>
            <li>
              <Link href="#">Subscribe</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-green-400 font-semibold mb-4">Social</h3>
          <ul className="space-y-2">
            <li>
              <Link href="#">Facebook</Link>
            </li>
            <li>
              <Link href="#">Brand Assets</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-green-400 font-semibold mb-4">Bem crew</h3>
          <ul className="space-y-2">
            <li>Csabi</li>
            <li>Gergő</li>
            <li>Nándi</li>
            <li>Szabi</li>
            <li>Zoli</li>
          </ul>
        </div>

        <div>
          <h3 className="text-green-400 font-semibold mb-4">Live act</h3>
          <ul className="space-y-2">
            <li>Double Herzig</li>
            <li>PaulAMKA</li>
          </ul>
        </div>
      </div>

      <div className="text-center text-sm text-gray-400 mt-10">
        © 2026 MyApp. All rights reserved.
      </div>
    </footer>
  );
};
