import * as React from "react";
import { cx } from "../utils";

export interface TabItem {
  key: string;
  label: React.ReactNode;
  content: React.ReactNode;
}

export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  tabs: TabItem[];
  /** Controlled active tab key. */
  value?: string;
  /** Initial active tab key for uncontrolled usage. */
  defaultValue?: string;
  onChange?: (key: string) => void;
}

export function Tabs({ tabs, value, defaultValue, onChange, className, ...rest }: TabsProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState<string | undefined>(
    () => defaultValue ?? tabs[0]?.key
  );
  const active = isControlled ? value : internal;

  const select = React.useCallback(
    (key: string) => {
      if (!isControlled) setInternal(key);
      onChange?.(key);
    },
    [isControlled, onChange]
  );

  const activePanel = tabs.find((t) => t.key === active);

  return (
    <div className={cx(className)} {...rest}>
      <div className="cui-tabs" role="tablist">
        {tabs.map((tab) => {
          const isActive = tab.key === active;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              id={`cui-tab-${tab.key}`}
              aria-selected={isActive}
              aria-controls={`cui-tabpanel-${tab.key}`}
              tabIndex={isActive ? 0 : -1}
              className="cui-tab"
              data-active={isActive || undefined}
              onClick={() => select(tab.key)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {activePanel && (
        <div
          role="tabpanel"
          id={`cui-tabpanel-${activePanel.key}`}
          aria-labelledby={`cui-tab-${activePanel.key}`}
          tabIndex={0}
        >
          {activePanel.content}
        </div>
      )}
    </div>
  );
}
