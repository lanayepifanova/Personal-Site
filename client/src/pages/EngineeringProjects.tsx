import { Entry } from "@/components/Plain";

// The engineering tab. (Engineering.tsx holds the resume tab's job list.)
const rcPlaneParts: [string, string][] = [
  ["Motor, propellers and speed controller", "$22.99"],
  ["XT60 to T-plug adapter", "$6.88"],
  ["Battery (2 × 3S 2200mAh)", "$34.19"],
  ["Servos (4 × SG90)", "$7.98"],
  ["Servo extensions", "$7.59"],
  ["Pushrods and control horns", "$12.99"],
  ["Transmitter (RadioMaster Pocket)", "$79.97"],
  ["Transmitter batteries (2 × 18650)", "$13.98"],
  ["Receiver (ER5A ELRS)", "$24.88"],
  ["Battery charger", "$9.49"],
  ["LiPo bag", "$8.99"],
  ["M3 screws", "$5.79"],
  ["Foam board", "$22.33"],
  ["LiPo voltage checker", "$9.99"],
  ["Battery straps", "$7.97"],
  ["Glue gun", "$7.97"],
];

// Pages side by side in one sideways-scrolling row, like the reels on the media tab.
function Gallery({
  folder,
  count,
  label,
  width,
  height,
  className,
}: {
  folder: string;
  count: number;
  label: string;
  width: number;
  height: number;
  className: string;
}) {
  return (
    <div className="plain-row mt-4" tabIndex={0} role="group" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <img
          key={i}
          src={`/images/${folder}/slide-${String(i + 1).padStart(2, "0")}.jpg`}
          alt={`${label}, page ${i + 1} of ${count}`}
          width={width}
          height={height}
          loading="lazy"
          className={`shrink-0 border border-gray-400 ${className}`}
        />
      ))}
    </div>
  );
}

export default function EngineeringProjectsSection() {
  return (
    <div className="space-y-10">
      <Entry title="Amateur RC Plane (In Progress)" role="Present">
        <p>This is a solo passion project: I am building an amateur RC plane, starting simple and working up to harder aircraft.</p>
        <ul className="list-disc pl-6">
          <li>
            <b>Goal:</b> Get a simple plane to fly, then build a quadcopter, then a VTOL plane.
          </li>
          <li>
            <b>Later:</b> Attach a camera to take footage.
          </li>
          <li>
            <b>Materials ordered:</b> $283.98 total
            <ul className="list-disc pl-6">
              {rcPlaneParts.map(([name, price]) => (
                <li key={name}>
                  {name}, {price}
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </Entry>
      <Entry title={<><a href="https://oedk.rice.edu" target="_blank" rel="noopener noreferrer">OEDK</a>, PTeam Engineering Design</>} role="Fall 2024">
        <p>
          As a PTeam member, I worked with a four-person team to prototype a physical therapy device for ACL
          rehabilitation program, advised by Dr. Andi Gobin.
          The client had torn their ACL twice and their meniscus once, and found traditional physical therapy too
          time-consuming and boring to keep up.
        </p>
        <ul className="list-disc pl-6">
          <li>
            <b>Solution:</b> A thigh rest on adjustable rods that attaches to a desk chair, for resistance band leg
            extensions while working.
          </li>
          <li>
            <b>Research:</b> Interviewed the client, studied ACL recovery and existing aids (electrical stimulation,
            blood flow restriction, wearables), and reviewed FDA and APTA requirements.
          </li>
          <li>
            <b>Design:</b> Morphed partial ideas into 26 complete solutions, brainstormed a second round, and narrowed
            them with Pugh screening and weighted scoring, ranking pain management and ease of use highest.
          </li>
          <li>
            <b>Prototyping:</b> Went from straws and tape, to cardboard and PVC, to a metal build with aluminum
            telescoping rods, a CAD-modeled 3D-printed thigh rest and spring-loaded pins.
          </li>
          <li>
            <b>Iteration:</b> Fixed instability by adding a second horizontal support and swapping the wheel for a
            tripod, then added an inflatable pad, velcro strap and adjustable resistance band.
          </li>
          <li>
            <b>Testing:</b> Held up to 29 lbs and passed the sharp-edge safety test after sanding; all 7 testers rated
            pain during use at the lowest score, and 6 of 7 rated it above 4 out of 5 for comfort and engagement.
          </li>
          <li>
            <b>What fell short:</b> Only 3 of 7 rated it above 4 out of 5 for ease of use, first-time setup took 102
            seconds against a target of under 90 (36 on the second try), and at 12 lbs it met the weight goal but
            exceeded the size limit.
          </li>
          <li>
            <b>Next steps:</b> A sturdier tripod mount, built-in resistance bands and a clamp that fits more chairs.
          </li>
        </ul>
        <div className="space-y-6 pt-6">
          <Gallery folder="pteam-report" count={32} label="PTeam design solution report" width={1600} height={2071} className="h-auto w-[min(85vw,460px)]" />
          <Gallery folder="pteam" count={34} label="PTeam final presentation" width={1600} height={900} className="h-auto w-[min(85vw,480px)]" />
        </div>
      </Entry>
      <Entry title="Rice Undergraduate Investment Fund" role="Fall 2024 – Spring 2025">
        <div className="space-y-6">
          <h4 className="font-bold">Spring 2025 – Energy Sector</h4>
          <p>
            As a Senior Analyst, I worked with the Energy Sector team to initiate coverage of Energy Transfer (NYSE: ET),
            a midstream company that transports and stores natural gas, crude oil and natural gas liquids.
          </p>
          <ul className="list-disc pl-6">
            <li>
              <b>Recommendation:</b> Buy, with a $21.02 target price against $16.33 at the time (April 2025), a 28.72% upside.
            </li>
            <li>
              <b>Thesis:</b> Natural gas demand from AI data centers, including a supply agreement with CloudBurst; $5 billion
                of planned 2025 growth capex; recent acquisitions; and an 8.99x EV/EBITDA multiple against a 12.11x peer
                average.
            </li>
            <li>
              <b>Model:</b> Operating model and five-year discounted cash flow (2025E to 2029E), with free cash flow going from
                about $10.4 billion to $10.7 billion.
            </li>
            <li>
              <b>Valuation:</b> $22.64 per share by perpetuity growth (0.3%) and $19.40 by terminal multiple (8.0x
                EV/EBITDA), using an 8.24% WACC with an 11.76% cost of equity from CAPM.
            </li>
            <li>
              <b>Comparables:</b> Enterprise Products Partners, Kinder Morgan and Williams.
            </li>
            <li>
              <b>Risks:</b> Commodity prices, interest rates and leverage, pipeline construction and approvals, Houston Ship
                Channel congestion, water limits on fracking and natural disasters.
            </li>
          </ul>
          <Gallery folder="ruif-et-memo" count={11} label="Energy Transfer (ET) investment memo" width={1600} height={2071} className="h-auto w-[min(85vw,460px)]" />
          <Gallery folder="ruif-et-pitch" count={22} label="Energy Transfer (ET) pitch deck" width={1600} height={900} className="h-auto w-[min(85vw,480px)]" />
          <h4 className="pt-4 font-bold">Fall 2024 – Industrials Sector</h4>
          <p>
            As a Junior Analyst, I worked with the Industrials Sector team on AMETEK, Inc. (NASDAQ: AME), a maker of
            electronic instruments and electromechanical devices.
          </p>
          <ul className="list-disc pl-6">
            <li>
              <b>Recommendation:</b> Buy, with a $199.35 target price against $190.92 at the time (November 2024), a 4.42% upside.
            </li>
            <li>
              <b>Thesis:</b> Growth through acquisitions, margins well above its peers, and exposure to trends like the Internet of
                Things.
            </li>
            <li>
              <b>Model:</b> Operating model and five-year discounted cash flow (2024E to 2028E), with free cash flow going
              from about $1.8 billion to $2.5 billion.
            </li>
            <li>
              <b>Valuation:</b> The average of $174.63 per share by perpetuity growth (3.0%) and $224.08 by terminal multiple (20.0x
                EV/EBITDA), using an 8.13% WACC with a 9.45% cost of equity from CAPM.
            </li>
            <li>
              <b>Comparables:</b> Fortive, Rockwell Automation and Vertiv.
            </li>
            <li>
              <b>Risks:</b> Geopolitics, raw material prices, acquisition integration, government regulation and customer
                destocking.
            </li>
          </ul>
          <Gallery folder="ruif-ame-memo" count={12} label="AMETEK (AME) investment memo" width={1600} height={2071} className="h-auto w-[min(85vw,460px)]" />
          <Gallery folder="ruif-ame-pitch" count={29} label="AMETEK (AME) pitch deck" width={1600} height={900} className="h-auto w-[min(85vw,480px)]" />
        </div>
      </Entry>

      <div id="bringing-health-home">
        <Entry
          title="Bringing Health Home: Addressing the Absence of Primary Care in Homeless Communities"
          role="Alternative Spring Break"
        >
          <p>
            Through Rice University's Center for Civic Leadership Alternative Spring Break program, our group explored the
            intersection of homelessness and primary healthcare in Houston and New Orleans.
          </p>
          <ul className="list-disc pl-6">
            <li>
              <b>Question:</b> What are the structural barriers to primary care for people experiencing homelessness?
            </li>
            <li>
              <b>Houston partners:</b> Precinct 2, ReVision and Lord of the Streets.
            </li>
            <li>
              <b>New Orleans partners:</b> Grace at the Green Light, Unity, Catholic Churches, Bridge House and Ozanam Inn.
            </li>
            <li>
              <b>Service:</b> Served food, toured organizations and shelters, and helped organize spaces.
            </li>
            <li>
              <b>Houston impact:</b> Made a survey for Lord of the Streets to screen applicants for a housing program, and an
              insurance resource guide for its clients.
            </li>
            <li>
              <b>Takeaways:</b> Homelessness is a multifaceted issue that requires comprehensive care, collective action and
              sustained engagement with community partners.
            </li>
          </ul>
          <Gallery folder="asb-health-home" count={12} label="Bringing Health Home project document" width={1600} height={2071} className="h-auto w-[min(85vw,460px)]" />
        </Entry>
      </div>

      <div id="repairing-the-leak">
        <Entry
          title="Repairing the Leak: Exploring the Link Between Waterway Pollution and Environmental Health"
          role="Alternative Spring Break, Spring 2025"
        >
          <p>
            Through the same program, our group studied environmental injustice along the Gulf Coast, focusing on health
            disparities caused by industrial pollution and sewage infrastructure.
          </p>
          <ul className="list-disc pl-6">
            <li>
              <b>Partners:</b> Texas Environmental Justice Advocacy Services, Sunrise Movement Houston and Texas Health &amp;
              Environmental Alliance.
            </li>
            <li>
              <b>Louisiana:</b> Met with the Pontchartrain Conservancy, took a toxic tour of Cancer Alley with Rise St. James,
              and visited the Lower Mississippi River model at Louisiana State University.
            </li>
            <li>
              <b>Cleanups:</b> Cleared debris at Olivewood Cemetery with Descendants of Olivewood, and cleaned up Woodruff
              Park with Texas Environmental Justice Advocacy Services.
            </li>
            <li>
              <b>Outreach:</b> Created a food resource handout for fishermen near the San Jacinto River Superfund site, and
              designed ideas for fish consumption advisory signs.
            </li>
            <li>
              <b>Advocacy:</b> Wrote a letter to a Houston City Council member about parks, helped residents report storm
              leaks, and designed little libraries with Sunrise Movement Houston.
            </li>
            <li>
              <b>Takeaways:</b> Waterway pollution falls hardest on historically marginalized communities, and community
              partners show how residents can push for protection.
            </li>
          </ul>
          <Gallery folder="asb-repairing-leak" count={30} label="Repairing the Leak project document" width={1600} height={2071} className="h-auto w-[min(85vw,460px)]" />
        </Entry>
      </div>
    </div>
  );
}
