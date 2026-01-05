/**
 * RulesSidebar Component - Swiss Design
 * Collapsible sidebar showing custody rules
 */

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { rules } from "@/data/calendar-data";
import { X, BookOpen } from "lucide-react";
import { useState } from "react";

export default function RulesSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      {/* Toggle button - visible when sidebar is closed */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg z-40"
          size="icon"
        >
          <BookOpen className="w-6 h-6" />
        </Button>
      )}
      
      {/* Sidebar */}
      <div
        className={`
          fixed top-0 right-0 h-full w-full md:w-96 bg-background border-l shadow-2xl z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-2xl font-bold">Règles de garde</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          {/* Content */}
          <ScrollArea className="flex-1 p-6">
            <div className="space-y-6">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Décision de justice établissant la résidence alternée des enfants mineurs.
                Toutes les modalités peuvent être modifiées par accord entre les parents.
              </p>
              
              {rules.sections.map((section, index) => (
                <Card key={index} className="p-4">
                  <h3 className="font-semibold text-lg mb-3 text-primary">
                    {section.title}
                  </h3>
                  <ul className="space-y-2">
                    {section.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="text-sm flex items-start gap-2"
                      >
                        <span className="text-primary mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
              
              <Card className="p-4 bg-muted">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Points essentiels
                </h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">→</span>
                    <span>
                      <strong>Numérotation ISO :</strong> Les semaines paires/impaires 
                      suivent la norme ISO 8601
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">→</span>
                    <span>
                      <strong>Changements :</strong> Toujours le vendredi à 19h pendant 
                      les vacances (sauf été : 31 juillet)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">→</span>
                    <span>
                      <strong>Responsabilité :</strong> Le parent dont la garde commence 
                      doit chercher l'enfant
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">→</span>
                    <span>
                      <strong>Collège :</strong> Fin des cours le vendredi soir, 
                      les vacances débutent donc ce jour
                    </span>
                  </li>
                </ul>
              </Card>
            </div>
          </ScrollArea>
        </div>
      </div>
      
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
