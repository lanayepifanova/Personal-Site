import { Entry } from "@/components/Plain";

// The engineering tab. (Engineering.tsx holds the resume tab's job list.)
const rcPlaneParts: [string, string][] = [
  ["motor, propellers and speed controller", "$22.99"],
  ["XT60 to T-plug adapter", "$6.88"],
  ["battery (2 × 3S 2200mAh)", "$34.19"],
  ["servos (4 × SG90)", "$7.98"],
  ["servo extensions", "$7.59"],
  ["pushrods and control horns", "$12.99"],
  ["transmitter (RadioMaster Pocket)", "$79.97"],
  ["transmitter batteries (2 × 18650)", "$13.98"],
  ["receiver (ER5A ELRS)", "$24.88"],
  ["battery charger", "$9.49"],
  ["LiPo bag", "$8.99"],
  ["M3 screws", "$5.79"],
  ["foam board", "$22.33"],
  ["LiPo voltage checker", "$9.99"],
  ["battery straps", "$7.97"],
  ["glue gun", "$7.97"],
];

export default function EngineeringProjectsSection() {
  return (
    <div className="space-y-10">
      <Entry title="Amateur RC Plane (in progress)">
        <ul className="list-disc pl-6">
          <li>goal: get a simple plane to fly, then build a quadcopter, then a VTOL plane</li>
          <li>later on, i want to attach a camera to take footage</li>
          <li>
            materials ordered ($283.98 total):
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
    </div>
  );
}
