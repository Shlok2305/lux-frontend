import { useState } from "react";
import { Card, CardBody } from "@nextui-org/react";

const Terms = ({ terms }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Card className="mb-8 rounded-lg bg-white p-4">
      <CardBody>
        <div className="mb-4 flex text-nowrap text-xs md:text-base">
          {terms.map((policy, index) => (
            <button
              key={index}
              className={`mr-8 pb-2 ${
                activeTab === index
                  ? "border-b-2 border-orange-500 text-orange-500"
                  : "text-gray-500"
              }`}
              onClick={() => setActiveTab(index)}
            >
              {policy.title}
            </button>
          ))}
        </div>
        <div className="mt-4">
          {terms[activeTab].content.map((content, index) => (
            <li key={index} className="mb-4 flex items-start">
              <span className="mr-2 text-red-500">•</span>
              <span>{content}</span>
            </li>
          ))}
        </div>
      </CardBody>
    </Card>
  );
};

export default Terms;
