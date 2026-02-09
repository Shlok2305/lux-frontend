import { Tabs, Tab, Card, CardBody, CardHeader } from "@nextui-org/react";
import { twMerge } from "tailwind-merge";

const LuxTabs = ({
  tabs = [
    {
      id: "photos",
      label: "Photos",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      id: "music",
      label: "Music",
      content:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    },
    {
      id: "videos",
      label: "Videos",
      content:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
  ],
  wrapperClassNames = "",
  cardClassNames = "",
  placement = "top",
}) => {
  const wrapperClassName = twMerge("flex w-full flex-col", wrapperClassNames);
  const cardClassName = twMerge("w-full", cardClassNames);
  return (
    <Tabs
      aria-label="Dynamic tabs"
      items={tabs}
      placement={placement}
      className="text-pink-50"
      classNames={{
        base: "text-red-500",
        tabList: "text-red-500",
        tab: "text-red-500",
        tabContent: "text-red-500",
        cursor: "text-red-500",
        panel: "text-red-500",
      }}
    >
      {(item) => (
        <Tab key={item.id} title={item.label}>
          <Card
            classNames={{
              base: cardClassName,
            }}
          >
            <CardBody>{item.content}</CardBody>
          </Card>
        </Tab>
      )}
    </Tabs>
  );
};

export default LuxTabs;
