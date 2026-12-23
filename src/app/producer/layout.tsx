import React from "react";
import { ProducerShell } from "@/components/producer/ProducerShell";

export default function ProducerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProducerShell>{children}</ProducerShell>;
}
