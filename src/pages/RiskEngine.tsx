
import { PageLayout } from "@/components/layout/PageLayout";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Upload } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

const RiskEngine = () => {
  const [entitySearch, setEntitySearch] = useState("");
  const [searchResults, setSearchResults] = useState<null | {
    entityName: string;
    riskScore: number;
    tier: number;
    trend: "up" | "down" | "stable";
  }>(null);

  const handleEntitySearch = () => {
    if (!entitySearch.trim()) {
      toast.error("Please enter an entity name or PAN");
      return;
    }

    // Simulate API search result
    setSearchResults({
      entityName: entitySearch.includes("Agro") ? entitySearch : `${entitySearch} Agro Traders`,
      riskScore: 735,
      tier: 2,
      trend: "up",
    });
    
    toast.success("Entity found in database");
  };

  const handleInvoiceUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      toast.success("Invoice uploaded for analysis", {
        description: "Analysis will be completed in approximately 30 seconds"
      });
    }
  };

  return (
    <PageLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Risk & Credit Engine</h1>
        <p className="text-muted-foreground">
          Analyze entity risk profiles and invoice quality
        </p>
      </div>

      <Tabs defaultValue="entity">
        <TabsList className="mb-6">
          <TabsTrigger value="entity">Entity Risk Lookup</TabsTrigger>
          <TabsTrigger value="invoice">Invoice Risk Estimator</TabsTrigger>
        </TabsList>

        <TabsContent value="entity">
          <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-100 mb-6">
            <h3 className="text-lg font-medium mb-4">Entity Risk Lookup</h3>
            <div className="flex gap-3 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Enter entity name or PAN number" 
                  className="pl-9"
                  value={entitySearch}
                  onChange={(e) => setEntitySearch(e.target.value)}
                />
              </div>
              <Button onClick={handleEntitySearch}>Search</Button>
            </div>

            {searchResults && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-muted rounded-xl p-4">
                    <div className="text-sm text-muted-foreground">Risk Score</div>
                    <div className="text-2xl font-semibold">{searchResults.riskScore}/1000</div>
                    <div className="mt-2 flex items-center">
                      <div className="w-full h-2 bg-muted-foreground/20 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${
                            searchResults.riskScore > 750 ? "bg-green-500" : 
                            searchResults.riskScore > 675 ? "bg-amber-500" : "bg-red-500"
                          }`}
                          style={{ width: `${(searchResults.riskScore/1000) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="mt-1 text-xs">
                      Trend: 
                      <span className={`ml-1 ${
                        searchResults.trend === "up" ? "text-green-500" : 
                        searchResults.trend === "down" ? "text-red-500" : ""
                      }`}>
                        {searchResults.trend === "up" ? "Improving" : 
                         searchResults.trend === "down" ? "Deteriorating" : "Stable"}
                      </span>
                    </div>
                  </div>
                  
                  <div className="bg-muted rounded-xl p-4">
                    <div className="text-sm text-muted-foreground">Tier Classification</div>
                    <div className="text-2xl font-semibold">Tier {searchResults.tier}</div>
                    <div className="mt-2 text-sm">
                      {searchResults.tier === 1 ? "Low risk profile with excellent repayment history" :
                       searchResults.tier === 2 ? "Moderate risk with strong repayment confidence" :
                       "Higher risk profile requiring additional verification"}
                    </div>
                  </div>
                  
                  <div className="bg-muted rounded-xl p-4">
                    <div className="text-sm text-muted-foreground">Default Probability</div>
                    <div className="text-2xl font-semibold">
                      {searchResults.tier === 1 ? "0.8%" : 
                       searchResults.tier === 2 ? "1.2%" : "2.5%"}
                    </div>
                    <div className="mt-2 text-sm">
                      vs 3.1% platform average
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-muted rounded-xl p-4">
                    <h4 className="font-medium mb-2">Historical Repayment Curve</h4>
                    <div className="h-40 flex items-center justify-center border rounded bg-white">
                      <p className="text-sm text-muted-foreground">Repayment trend visualization</p>
                    </div>
                  </div>
                  
                  <div className="bg-muted rounded-xl p-4">
                    <h4 className="font-medium mb-2">Document Anomaly Detection</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                        <span>Address verification: Matched</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                        <span>Bank account verification: Valid</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                        <span>GST filings: Current</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-2 h-2 rounded-full bg-amber-500 mr-2"></div>
                        <span>Invoice pattern analysis: Slight anomaly detected</span>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div className="bg-muted rounded-xl p-4">
                  <h4 className="font-medium mb-2">Linked Buyer Default History</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="text-xs text-muted-foreground border-b">
                        <tr>
                          <th className="px-3 py-2 text-left">Buyer Name</th>
                          <th className="px-3 py-2 text-left">Last Transaction</th>
                          <th className="px-3 py-2 text-left">Default Rate</th>
                          <th className="px-3 py-2 text-left">Delay Frequency</th>
                          <th className="px-3 py-2 text-left">Risk Assessment</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="px-3 py-2">ABC Processing Mills</td>
                          <td className="px-3 py-2">23 Apr 2025</td>
                          <td className="px-3 py-2">0.0%</td>
                          <td className="px-3 py-2">None</td>
                          <td className="px-3 py-2">
                            <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-0.5 rounded">Low</span>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="px-3 py-2">XYZ Agro Corp</td>
                          <td className="px-3 py-2">15 Mar 2025</td>
                          <td className="px-3 py-2">0.0%</td>
                          <td className="px-3 py-2">1-2 days (2 instances)</td>
                          <td className="px-3 py-2">
                            <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2 py-0.5 rounded">Medium</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="invoice">
          <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-100">
            <h3 className="text-lg font-medium mb-4">Invoice Risk Estimator</h3>
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-4">
                Upload an invoice to analyze risk profile, perform OCR verification, and detect potential fraud.
              </p>
              
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-10 text-center">
                <Upload className="mx-auto h-10 w-10 text-muted-foreground mb-4" />
                <h4 className="text-lg font-medium mb-2">Upload Invoice</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Drag and drop or click to upload PDF or image file
                </p>
                <input 
                  type="file" 
                  id="invoice-upload"
                  className="hidden" 
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleInvoiceUpload}
                />
                <Button asChild>
                  <label htmlFor="invoice-upload">Select File</label>
                </Button>
              </div>
            </div>
            
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-medium mb-2">AI Analysis Report</h4>
              <p className="text-sm text-muted-foreground">
                Upload an invoice to see the AI risk analysis report
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
};

export default RiskEngine;
