import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { homeFAQs } from '@/data/faq'
import AnimatedSection from '@/components/animations/AnimatedSection'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'

export default function FAQSection() {
  return (
    <section id="faq-section" className="bg-white section-padding faq-section">
      <div className="container-main max-w-3xl faq-container">
        <AnimatedSection className="text-center faq-header">
          <p className="section-label faq-label">FAQ</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy mt-4 faq-title">Frequently Asked Questions</h2>
        </AnimatedSection>

        <StaggerContainer className="mt-16 space-y-3 faq-list-container" staggerDelay={0.08}>
          <Accordion type="single" collapsible className="space-y-3 faq-accordion">
            {homeFAQs.map(({ id, question, answer }) => (
              <StaggerItem key={id}>
                <AccordionItem value={id} className="bg-white border border-border shadow-sm rounded-2xl px-6 md:px-8 hover:shadow-md hover:border-brand/40 data-[state=open]:border-brand data-[state=open]:shadow-md transition-all duration-300 relative overflow-hidden group faq-item">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand opacity-0 group-hover:opacity-50 group-data-[state=open]:opacity-100 transition-opacity duration-300 faq-item-highlight" />
                  
                  <AccordionTrigger className="text-left py-6 hover:no-underline transition-colors [&>svg]:text-brand [&>svg]:w-5 [&>svg]:h-5 [&>svg]:transition-transform [&>svg]:duration-300 faq-trigger">
                    <div className="flex items-center gap-4 flex-1 faq-trigger-content">
                      <div className="w-10 h-10 rounded-full bg-brand/5 border border-brand/10 flex items-center justify-center flex-shrink-0 group-data-[state=open]:bg-brand group-data-[state=open]:border-brand transition-colors duration-300 faq-icon-wrapper">
                        <span className="font-heading font-bold text-sm text-brand group-data-[state=open]:text-white transition-colors duration-300 faq-icon-text">Q.</span>
                      </div>
                      <span className="font-heading font-semibold text-navy text-[16px] group-hover:text-brand group-data-[state=open]:text-brand transition-colors faq-question">{question}</span>
                    </div>
                  </AccordionTrigger>
                  
                  <AccordionContent className="text-text-secondary text-[15px] leading-relaxed pb-6 pl-[56px] pr-6 faq-answer">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              </StaggerItem>
            ))}
          </Accordion>
        </StaggerContainer>
      </div>
    </section>
  )
}
