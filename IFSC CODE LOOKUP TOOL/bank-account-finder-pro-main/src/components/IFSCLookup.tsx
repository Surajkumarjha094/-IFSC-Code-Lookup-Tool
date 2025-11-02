import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Search, AlertCircle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import BankInfoCard from "./BankInfoCard";
import SampleIFSCCodes from "./SampleIFSCCodes";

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

const IFSCLookup = () => {
  const [ifscCode, setIfscCode] = useState("");
  const [bankInfo, setBankInfo] = useState<BankInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { toast } = useToast();

  const validateIFSC = (code: string): boolean => {
    // IFSC code format: 4 letters + 7 characters (letters/numbers)
    const ifscRegex = /^[A-Z]{4}[A-Z0-9]{7}$/;
    return ifscRegex.test(code.toUpperCase());
  };

  const fetchBankInfo = async () => {
    if (!ifscCode.trim()) {
      setError("Please enter an IFSC code");
      return;
    }

    const upperIFSC = ifscCode.toUpperCase().trim();
    console.log("Looking up IFSC:", upperIFSC);
    
    if (!validateIFSC(upperIFSC)) {
      setError("Invalid IFSC code format. IFSC should be 11 characters (e.g., SBIN0000123)");
      return;
    }

    setLoading(true);
    setError("");
    setBankInfo(null);

    try {
      const apiUrl = `https://ifsc.razorpay.com/${upperIFSC}`;
      console.log("API URL:", apiUrl);
      
      const response = await fetch(apiUrl);
      console.log("Response status:", response.status);
      
      if (!response.ok) {
        if (response.status === 404) {
          // Try alternative API
          console.log("Trying alternative API...");
          const altResponse = await fetch(`https://bank-apis.justinclicks.com/API/V1/IFSC/${upperIFSC}/`);
          console.log("Alternative API status:", altResponse.status);
          
          if (!altResponse.ok) {
            throw new Error(`IFSC code "${upperIFSC}" not found in our database. Please verify the code and try again.`);
          }
          
          const altData = await altResponse.json();
          console.log("Alternative API data:", altData);
          
          if (altData && altData.status === "success") {
            const transformedData = {
              BANK: altData.bank,
              IFSC: altData.ifsc,
              BRANCH: altData.branch,
              ADDRESS: altData.address,
              CONTACT: altData.contact || "Not available",
              CITY: altData.city,
              RTGS: true, // Assume modern banks support these
              NEFT: true,
              IMPS: true,
              UPI: true,
              STATE: altData.state,
              DISTRICT: altData.district || altData.city
            };
            setBankInfo(transformedData);
            toast({
              title: "Success!",
              description: "Bank details fetched successfully",
            });
            return;
          }
        }
        throw new Error("Failed to fetch bank details. Please try again.");
      }

      const data = await response.json();
      console.log("Razorpay API data:", data);
      setBankInfo(data);
      toast({
        title: "Success!",
        description: "Bank details fetched successfully",
      });
    } catch (err) {
      console.error("Error fetching bank details:", err);
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchBankInfo();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase();
    setIfscCode(value);
    if (error) setError("");
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <Card className="border-border/50 bg-card/95 backdrop-blur-sm shadow-lg">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto p-3 rounded-full bg-primary/10 w-fit">
            <Search className="h-8 w-8 text-primary" />
          </div>
          <div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              IFSC Code Lookup
            </CardTitle>
            <CardDescription className="text-lg mt-2">
              Enter an IFSC code to get detailed bank information instantly
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Try: SBIN0000123, HDFC0000123, ICIC0000123"
                  value={ifscCode}
                  onChange={handleInputChange}
                  className="text-center text-lg font-mono tracking-wider h-12 pr-12"
                  maxLength={11}
                />
                {ifscCode && validateIFSC(ifscCode) && (
                  <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-green-500" />
                )}
              </div>
              <p className="text-sm text-muted-foreground text-center">
                IFSC codes are 11 characters long (4 letters + 7 alphanumeric)
              </p>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-lg font-semibold"
              disabled={loading || !ifscCode.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Looking up...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-5 w-5" />
                  Get Bank Details
                </>
              )}
            </Button>
          </form>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {bankInfo && (
        <div className="animate-in slide-in-from-bottom-4 duration-500">
          <BankInfoCard bankInfo={bankInfo} />
        </div>
      )}

      {!bankInfo && !loading && (
        <div className="animate-in slide-in-from-bottom-4 duration-500">
          <SampleIFSCCodes />
        </div>
      )}
    </div>
  );
};

export default IFSCLookup;