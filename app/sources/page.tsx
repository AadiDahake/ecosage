import Link from "next/link";

export default function SavingsAndRebates() {
  return (
    <div className="prose m-8">
      <h1>Sources</h1>
      <h2>Text Sources</h2>
      <ul className="text-gray-800 marker:text-gray-800">
        <li>https://www.epa.gov/</li>
        <li>https://www.un.org/en/climatechange/what-is-renewable-energy</li>
        <li>https://www.un.org/en/actnow/home-energy</li>
        <li>
          https://science.nasa.gov/climate-change/faq/is-it-too-late-to-prevent-climate-change
        </li>
        <li>https://www.britannica.com/science/renewable-energy</li>
        <li>https://www.britannica.com/science/fossil-fuel</li>
        <li>https://www.marketwatch.com/guides/</li>
        <li>
          https://www.forbes.com/home-improvement/solar/solar-tax-credit-by-state/
        </li>
      </ul>
      <h2>Image Sources</h2>
      <ul className="text-gray-800 marker:text-gray-800">
        <li>
          https://unsplash.com/photos/solar-panels-on-green-field-513dBrMJ_5w
        </li>
        <li>
          https://unsplash.com/photos/brown-trees-on-forest-during-daytime-rtsOc4q65B4
        </li>
        <li>
          https://unsplash.com/photos/birds-eye-view-of-grassland-beside-mountain-ucYWe5mzTMU
        </li>
        <li>
          https://unsplash.com/photos/photo-of-concrete-dam-in-lake-near-mountains-during-daytime-D0YnsPVIFKU
        </li>
        <li>
          https://unsplash.com/photos/windmills-on-green-field-under-white-sky-during-daytime-eIBTh5DXW9w
        </li>
        <li>
          https://unsplash.com/photos/a-dollar-bill-with-a-plant-growing-out-of-it-Y_PgbgGMfNs
        </li>
        <li>
          https://unsplash.com/photos/green-plant-in-a-mason-jar-IlAEx1TmOd8
        </li>
        <li>
          https://unsplash.com/photos/a-glass-jar-filled-with-coins-and-a-plant-joqWSI9u_XM
        </li>
        <li>
          https://unsplash.com/photos/green-plant-in-clear-glass-vase-ZVprbBmT8QA
        </li>
        <li>https://unsplash.com/photos/pile-of-newspapers-H6eaxcGNQbU</li>
      </ul>
      <h2>Other Notices</h2>
      <p>
        AI is only used for brainstorming website content that is displayed; not
        used on the final product.
      </p>
      <p>
        <Link href="https://www.footprintcalculator.org/home/en">
          Footprint Calculator
        </Link>{" "}
        was embedded onto the site and used to make the carbon footprint
        calculator.
      </p>
    </div>
  );
}
