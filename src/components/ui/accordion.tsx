"use client";

import { useState, ReactNode, FC } from "react";

interface AccordionItemProps {
  value: string;
  children: ReactNode;
}

interface AccordionTriggerProps {
  children: ReactNode;
  className?: string;
}

interface AccordionContentProps {
  children: ReactNode;
}

interface AccordionProps {
  type?: "single" | "multiple";
  className?: string;
  children: ReactNode;
}

export const Accordion: FC<AccordionProps> = ({
  type = "single",
  className = "",
  children,
}) => {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (value: string) => {
    if (type === "single") {
      setOpenItems(openItems.includes(value) ? [] : [value]);
    } else {
      setOpenItems(
        openItems.includes(value)
          ? openItems.filter((item) => item !== value)
          : [...openItems, value],
      );
    }
  };

  return (
    <div className={className}>
      {Array.isArray(children)
        ? children.map((child) =>
            child?.props?.value
              ? {
                  ...child,
                  props: {
                    ...child.props,
                    isOpen: openItems.includes(child.props.value),
                    onToggle: () => toggleItem(child.props.value),
                  },
                }
              : child,
          )
        : children}
    </div>
  );
};

export const AccordionItem: FC<AccordionItemProps> = ({ value, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border rounded">
      {Array.isArray(children) &&
        children.map((child) =>
          child?.props?.onClick
            ? {
                ...child,
                props: {
                  ...child.props,
                  onClick: () => setIsOpen(!isOpen),
                },
              }
            : child?.type?.name === "AccordionContent"
              ? {
                  ...child,
                  props: {
                    ...child.props,
                    isOpen,
                  },
                }
              : child,
        )}
    </div>
  );
};

export const AccordionTrigger: FC<AccordionTriggerProps> = ({
  children,
  className = "",
}) => {
  return <button className={className}>{children}</button>;
};

export const AccordionContent: FC<AccordionContentProps> = ({ children }) => {
  return <div>{children}</div>;
};
