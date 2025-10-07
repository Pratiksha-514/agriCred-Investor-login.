
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const DealFilters = () => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-card border border-slate-100 sticky top-[80px]">
      <h3 className="font-medium mb-4">Filters</h3>
      
      <Accordion type="multiple" defaultValue={["loanType", "tenure", "entityType"]}>
        <AccordionItem value="loanType">
          <AccordionTrigger>Loan Type</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="invoice" />
                <Label htmlFor="invoice">Invoice Discounting</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="warehouse" />
                <Label htmlFor="warehouse">Warehouse Receipt</Label>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="tenure">
          <AccordionTrigger>Tenure</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider 
                defaultValue={[15, 180]} 
                min={15} 
                max={180} 
                step={1} 
              />
              <div className="flex justify-between text-sm">
                <span>15 days</span>
                <span>180 days</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="entityType">
          <AccordionTrigger>Entity Type</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="fpo" />
                <Label htmlFor="fpo">FPO</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="farmer" />
                <Label htmlFor="farmer">Farmer</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="trader" />
                <Label htmlFor="trader">Trader</Label>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="riskTier">
          <AccordionTrigger>Risk Tier</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="tier1" />
                <Label htmlFor="tier1">Tier 1 (Low Risk)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="tier2" />
                <Label htmlFor="tier2">Tier 2 (Medium Risk)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="tier3" />
                <Label htmlFor="tier3">Tier 3 (High Risk)</Label>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="discountRate">
          <AccordionTrigger>Discount Rate</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider 
                defaultValue={[10]} 
                min={8} 
                max={20} 
                step={0.1} 
              />
              <div className="flex justify-between text-sm">
                <span>Min: 10%</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="commodity">
          <AccordionTrigger>Commodity</AccordionTrigger>
          <AccordionContent>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select commodity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rice">Rice</SelectItem>
                <SelectItem value="wheat">Wheat</SelectItem>
                <SelectItem value="cotton">Cotton</SelectItem>
                <SelectItem value="pulses">Pulses</SelectItem>
                <SelectItem value="oilseeds">Oilseeds</SelectItem>
              </SelectContent>
            </Select>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="verified">
          <AccordionTrigger>Verification</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="repayment" />
                <Label htmlFor="repayment">Repayment Party</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="invoiceOcr" />
                <Label htmlFor="invoiceOcr">Invoice OCR</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="collateral" />
                <Label htmlFor="collateral">Collateral Docs</Label>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="repaymentStatus">
          <AccordionTrigger>Repayment Status</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="onTime" />
                <Label htmlFor="onTime">On-time</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="delayed" />
                <Label htmlFor="delayed">Delayed once</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="defaulted" />
                <Label htmlFor="defaulted">Defaulted</Label>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="region">
          <AccordionTrigger>Region</AccordionTrigger>
          <AccordionContent>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="maharashtra">Maharashtra</SelectItem>
                <SelectItem value="punjab">Punjab</SelectItem>
                <SelectItem value="telangana">Telangana</SelectItem>
                <SelectItem value="karnataka">Karnataka</SelectItem>
                <SelectItem value="madhya-pradesh">Madhya Pradesh</SelectItem>
              </SelectContent>
            </Select>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};
