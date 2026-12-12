"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqItem } from "@/lib/faqJsonLd";

export function SeoFaq({ items }: { items: FaqItem[] }) {
    return (
        <Accordion multiple={false}>
            {items.map((item, index) => (
                <AccordionItem key={item.question} value={`faq-${index}`}>
                    <AccordionTrigger className='cursor-pointer'>{item.question}</AccordionTrigger>
                    <AccordionContent>
                        <p>{item.answer}</p>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    );
}
