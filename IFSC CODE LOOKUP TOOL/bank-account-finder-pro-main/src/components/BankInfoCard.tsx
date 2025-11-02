import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building2, CreditCard, Phone, Globe } from "lucide-react";

interface BankInfo {
  BANK: string;
  IFSC: string;
  BRANCH: string;
  ADDRESS: string;
  CONTACT: string;
  CITY: string;
  RTGS: boolean;
  NEFT: boolean;
  IMPS: boolean;
  UPI: boolean;
  STATE: string;
  DISTRICT: string;
}

interface BankInfoCardProps {
  bankInfo: BankInfo;
}

const BankInfoCard = ({ bankInfo }: BankInfoCardProps) => {
  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg border-border/50 bg-card/95 backdrop-blur-sm">
      <CardHeader className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Building2 className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-foreground">
              {bankInfo.BANK}
            </CardTitle>
            <p className="text-muted-foreground font-medium">
              IFSC: {bankInfo.IFSC}
            </p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {bankInfo.RTGS && <Badge variant="secondary">RTGS</Badge>}
          {bankInfo.NEFT && <Badge variant="secondary">NEFT</Badge>}
          {bankInfo.IMPS && <Badge variant="secondary">IMPS</Badge>}
          {bankInfo.UPI && <Badge variant="secondary">UPI</Badge>}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-4">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-semibold text-foreground">Branch Details</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {bankInfo.BRANCH}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="space-y-1">
              <h3 className="font-semibold text-foreground">Address</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {bankInfo.ADDRESS}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <h3 className="font-semibold text-foreground text-sm">City</h3>
                <p className="text-sm text-muted-foreground">{bankInfo.CITY}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Globe className="h-5 w-5 text-muted-foreground" />
              <div>
                <h3 className="font-semibold text-foreground text-sm">State</h3>
                <p className="text-sm text-muted-foreground">{bankInfo.STATE}</p>
              </div>
            </div>
          </div>

          {bankInfo.DISTRICT && (
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <h3 className="font-semibold text-foreground text-sm">District</h3>
                <p className="text-sm text-muted-foreground">{bankInfo.DISTRICT}</p>
              </div>
            </div>
          )}

          {bankInfo.CONTACT && (
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-muted-foreground" />
              <div>
                <h3 className="font-semibold text-foreground text-sm">Contact</h3>
                <p className="text-sm text-muted-foreground">{bankInfo.CONTACT}</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default BankInfoCard;