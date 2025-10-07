
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Download, FileText, FileArchive, FileClock } from "lucide-react";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { toast } from "sonner";

const Documents = () => {
  const handleDownload = (documentName: string) => {
    toast.success(`Downloading ${documentName}`, {
      description: "Your document will be available shortly",
    });
  };

  // Sample data for documents
  const investmentDocs = [
    { id: "INV-9481", entity: "Trader Y", date: "15 Apr 2025", files: ["Invoice", "Escrow Agreement", "Buyer Undertaking"] },
    { id: "INV-9477", entity: "FPO-Z", date: "10 May 2025", files: ["Invoice", "Escrow Agreement"] },
    { id: "INV-9475", entity: "Agro Traders", date: "22 Mar 2025", files: ["Invoice", "Escrow Agreement", "Buyer Undertaking"] },
    { id: "INV-9472", entity: "Rice Mills Ltd", date: "05 Feb 2025", files: ["Invoice", "Escrow Agreement"] },
  ];

  const monthlyCertificates = [
    { month: "April 2025", downloadDate: "05 May 2025", size: "156 KB" },
    { month: "March 2025", downloadDate: "05 Apr 2025", size: "142 KB" },
    { month: "February 2025", downloadDate: "05 Mar 2025", size: "138 KB" },
    { month: "January 2025", downloadDate: "05 Feb 2025", size: "145 KB" },
  ];

  const tdsCertificates = [
    { quarter: "Q1 2025", period: "Jan-Mar 2025", downloadDate: "15 Apr 2025", size: "245 KB" },
    { quarter: "Q4 2024", period: "Oct-Dec 2024", downloadDate: "15 Jan 2025", size: "238 KB" },
  ];

  return (
    <PageLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Documents & Reports</h1>
        <p className="text-muted-foreground">
          Access and download all your investment documents and reports
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-100">
          <h3 className="font-medium mb-4">Investment Documents</h3>
          <Accordion type="single" collapsible className="w-full">
            {investmentDocs.map((doc) => (
              <AccordionItem key={doc.id} value={doc.id}>
                <AccordionTrigger className="py-4 px-2 hover:no-underline">
                  <div className="flex items-center">
                    <FileArchive className="h-5 w-5 mr-3 text-primary-400" />
                    <div className="text-left">
                      <div className="font-medium">{doc.id} - {doc.entity}</div>
                      <div className="text-xs text-muted-foreground">Investment Date: {doc.date}</div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-2 pb-4">
                  <div className="space-y-3 pl-8">
                    {doc.files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <FileText className="h-4 w-4 mr-2 text-muted-foreground" />
                          <span className="text-sm">{file}.pdf</span>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => handleDownload(`${doc.id} ${file}`)}>
                          <Download className="h-3.5 w-3.5 mr-1.5" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-100">
          <h3 className="font-medium mb-4">Monthly Interest Certificates</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="text-xs text-muted-foreground">
                <tr className="border-b">
                  <th className="px-3 py-3 text-left font-medium">Month</th>
                  <th className="px-3 py-3 text-left font-medium">Available From</th>
                  <th className="px-3 py-3 text-left font-medium">Size</th>
                  <th className="px-3 py-3 text-left font-medium"></th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {monthlyCertificates.map((cert, index) => (
                  <tr key={index} className="border-b hover:bg-muted/50">
                    <td className="px-3 py-3">
                      <div className="flex items-center">
                        <FileClock className="h-4 w-4 mr-2 text-primary-400" />
                        {cert.month}
                      </div>
                    </td>
                    <td className="px-3 py-3">{cert.downloadDate}</td>
                    <td className="px-3 py-3">{cert.size}</td>
                    <td className="px-3 py-3">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleDownload(`Interest Certificate - ${cert.month}`)}
                      >
                        <Download className="h-3.5 w-3.5 mr-1.5" /> Download
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-100">
            <h3 className="font-medium mb-4">TDS Certificates</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="text-xs text-muted-foreground">
                  <tr className="border-b">
                    <th className="px-3 py-3 text-left font-medium">Period</th>
                    <th className="px-3 py-3 text-left font-medium"></th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {tdsCertificates.map((cert, index) => (
                    <tr key={index} className="border-b hover:bg-muted/50">
                      <td className="px-3 py-3">
                        <div>
                          <div className="font-medium">{cert.quarter}</div>
                          <div className="text-xs text-muted-foreground">{cert.period}</div>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => handleDownload(`TDS Certificate - ${cert.quarter}`)}
                        >
                          <Download className="h-3.5 w-3.5 mr-1.5" /> Download
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-100">
            <h3 className="font-medium mb-4">Ledger Exports</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 mr-3 text-primary-400" />
                  <div>
                    <div className="font-medium">Complete Ledger</div>
                    <div className="text-xs text-muted-foreground">All transactions history</div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleDownload("Complete Ledger - CSV")}
                  >
                    <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleDownload("Complete Ledger - PDF")}
                  >
                    <Download className="h-3.5 w-3.5 mr-1.5" /> PDF
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 mr-3 text-primary-400" />
                  <div>
                    <div className="font-medium">FY 2024-25 Ledger</div>
                    <div className="text-xs text-muted-foreground">For tax filing purposes</div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleDownload("FY 2024-25 Ledger - CSV")}
                  >
                    <Download className="h-3.5 w-3.5 mr-1.5" /> CSV
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleDownload("FY 2024-25 Ledger - PDF")}
                  >
                    <Download className="h-3.5 w-3.5 mr-1.5" /> PDF
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Documents;
