
import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export type Breadcrumb = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  items: Breadcrumb[];
};

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="flex items-center space-x-1 text-sm">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <ChevronRight className="h-4 w-4 text-gray-400" />}
          {item.href && index !== items.length - 1 ? (
            <Link
              to={item.href}
              className="text-gray-600 hover:text-gray-900 hover:underline"
            >
              {item.label}
            </Link>
          ) : (
            <span className={index === items.length - 1 ? "font-medium text-gray-900" : "text-gray-600"}>
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
