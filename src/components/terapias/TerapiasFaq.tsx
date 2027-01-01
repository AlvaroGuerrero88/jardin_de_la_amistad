"use client";

import { useState } from "react";
import { Accordion, AccordionItem } from "@/components/ui/accordion";

export function TerapiasFaq({ questions }: { questions: readonly { q: string; a: string }[] }) {
    const [open, setOpen] = useState<number | null>(null);

    return (
        <Accordion className="space-y-0">
            {questions.map((item, index) => (
                <div key={item.q} className="border-b-2 border-line">
                    <AccordionItem
                        title={item.q}
                        isOpen={open === index}
                        onClick={() => setOpen(open === index ? null : index)}
                        color="bg-white text-navy"
                        className="mb-0 rounded-none"
                    >
                        <p className="text-base font-normal leading-relaxed text-soft">{item.a}</p>
                    </AccordionItem>
                </div>
            ))}
        </Accordion>
    );
}
