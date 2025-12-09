import { Info, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 h-full px-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-medium text-foreground leading-tight">
              Katastrofeforebyggelse Budget
            </h1>
            <p className="text-xs text-muted-foreground hidden sm:block">
              Interaktivt planlægningsværktøj
            </p>
          </div>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" data-testid="button-info">
              <Info className="w-5 h-5" />
              <span className="sr-only">Om dette værktøj</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Om Dette Værktøj</DialogTitle>
              <DialogDescription>
                Lær hvordan katastrofeforebyggelse beskytter dig og din familie
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 text-sm text-muted-foreground">
              <p>
                Dette interaktive værktøj hjælper dig med at visualisere, hvordan du kan 
                allokere dit budget til katastrofeforebyggelse baseret på hvor du bor.
              </p>
              <div className="space-y-2">
                <h4 className="font-medium text-foreground">Sådan bruger du det:</h4>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Klik på et land på kortet for at vælge din placering</li>
                  <li>Brug skyderen eller knapperne til at indstille dit budget</li>
                  <li>Se anbefalede beskyttelsesforanstaltninger</li>
                </ol>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-foreground">Hvad budgettet dækker:</h4>
                <ul className="list-disc list-inside space-y-1">
                  <li>Nødforsyninger og overlevelsesudstyr</li>
                  <li>Hjemmeforbedringer og forstærkning</li>
                  <li>Forsikring og økonomisk beskyttelse</li>
                  <li>Evakueringsplanlægning og udstyr</li>
                </ul>
              </div>
              <p className="text-xs italic">
                Bemærk: Estimater er vejledende og baseret på generel forskning 
                i katastrofeforebyggelse.
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}
