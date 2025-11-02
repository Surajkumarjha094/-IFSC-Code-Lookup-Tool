import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Copy, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const SampleIFSCCodes = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const { toast } = useToast();

  const sampleCodes = [
    { ifsc: "SBIN0000123", bank: "State Bank of India", branch: "New Delhi Main Branch" },
    { ifsc: "HDFC0000123", bank: "HDFC Bank", branch: "Mumbai Fort" },
    { ifsc: "ICIC0000123", bank: "ICICI Bank", branch: "Delhi Cannaught Place" },
    { ifsc: "AXIS0000123", bank: "Axis Bank", branch: "Bangalore MG Road" },
    { ifsc: "PUNB0000123", bank: "Punjab National Bank", branch: "Chennai Anna Salai" },
  ];

  const copyToClipboard = async (ifscCode: string) => {
    try {
      await navigator.clipboard.writeText(ifscCode);
      setCopiedCode(ifscCode);
      toast({
        title: "Copied!",
        description: `IFSC code ${ifscCode} copied to clipboard`,
      });
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="border-border/50 bg-card/95 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Try Sample IFSC Codes</CardTitle>
        <CardDescription>
          Click on any IFSC code below to copy it and test the lookup
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3">
          {sampleCodes.map((item) => (
            <div
              key={item.ifsc}
              className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-accent/50 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline" className="font-mono text-xs">
                    {item.ifsc}
                  </Badge>
                </div>
                <p className="text-sm font-medium">{item.bank}</p>
                <p className="text-xs text-muted-foreground">{item.branch}</p>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => copyToClipboard(item.ifsc)}
                className="h-8 w-8 p-0"
              >
                {copiedCode === item.ifsc ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default SampleIFSCCodes;