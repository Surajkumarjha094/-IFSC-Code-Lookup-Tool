import IFSCLookup from "@/components/IFSCLookup";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 py-8 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent mb-4">
            Bank IFSC Lookup
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get instant access to comprehensive bank details using IFSC codes. 
            Fast, accurate, and reliable bank information at your fingertips.
          </p>
        </div>
        
        <IFSCLookup />
        
        <div className="text-center mt-12 text-sm text-muted-foreground">
          <p>Data powered by reliable banking APIs • Always up-to-date</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
