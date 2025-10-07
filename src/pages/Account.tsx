
import React from 'react';
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Switch } from '../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Separator } from '../components/ui/separator';
import { Check } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';


const Settings = () => {
  const handleSave = (section: string) => {
    toast.success(`${section} settings saved successfully`);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  return (
    <PageLayout>
      <div className="flex flex-col space-y-6">
        <h1 className="text-3xl font-bold">Settings</h1>
        
        <Tabs defaultValue="profile">
          <TabsList className="mb-6">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="banking">Banking</TabsTrigger>
            <TabsTrigger value="investment">Investment Preferences</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>
          
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Investor Profile</CardTitle>
                <CardDescription>Update your business information</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="millName"> Name</Label>
                      <Input id="millName" defaultValue="Mr.ABC" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="businessType">Investor Type</Label>
                      <Input id="businessType" defaultValue="Individual Investor" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pan">PAN</Label>
                      <Input id="pan" defaultValue="ABCDE1234F" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gstin">Adhar Number</Label>
                      <Input id="gstin" defaultValue="27ABCDE1234F1Z5" disabled />
                    </div>
                   
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Input id="phone" defaultValue="+91 8623407891" disabled />
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="absolute right-1 top-1/2 -translate-y-1/2 h-7 px-2 flex items-center gap-1"
                        >
                          <Check className="w-3 h-3" />
                          Verify
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emailAddress">Email Address</Label>
                      <div className="relative">
                        <Input id="phone" defaultValue="agripromills" disabled />
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="absolute right-1 top-1/2 -translate-y-1/2 h-7 px-2 flex items-center gap-1"
                        >
                          <Check className="w-3 h-3" />
                          Verify
                        </Button>
                      </div>
                      
                      
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <Label htmlFor="address">Business Address</Label>
                    <Input id="address" defaultValue="123 Mill Road, Industrial Area" disabled />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" defaultValue="Pune" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input id="state" defaultValue="Maharashtra" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="pincode">Pincode</Label>
                      <Input id="pincode" defaultValue="411001" disabled />
                    </div>
                  </div>
                  
                  <Separator />
                  
                 
                  
                  <Button type="button">Edit Details</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="banking">
            <Card>
              <CardHeader>
                <CardTitle>Banking Information</CardTitle>
                <CardDescription>Manage your bank accounts and auto-debit settings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="border p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="font-medium">Primary Bank Account</div>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm text-gray-500">Bank Name</Label>
                        <div>HDFC Bank</div>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-500">Account Type</Label>
                        <div>Current</div>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-500">Account Number</Label>
                        <div>XXXX XXXX 5678</div>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-500">IFSC Code</Label>
                        <div>HDFC0001234</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="font-medium">Auto-Debit Mandate</div>
                      <div className="flex items-center space-x-2">
                        <Switch id="autoDebit" defaultChecked />
                        <Label htmlFor="autoDebit">Active</Label>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      Auto-debit allows us to automatically debit your account on invoice due dates.
                      This helps maintain your credit score and prevents missed payments.
                    </p>
                    <div className="flex gap-4">
                      <Button variant="outline">Modify Mandate</Button>
                      <Button variant="outline">View Agreement</Button>
                    </div>
                  </div>
                  
                  <div className="border p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="font-medium">UPI Details</div>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm text-gray-500">UPI ID</Label>
                        <div>millprocessing@okhdfcbank</div>
                      </div>
                    </div>
                  </div>
                  
                  <Button>Add Another Bank Account</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="investment">
          <Card>
            <CardHeader>
              <CardTitle>Auto-Invest Preferences</CardTitle>
              <CardDescription>Configure your automatic investment criteria</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Enable Auto-Invest</h4>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      Automatically invest based on your criteria
                    </p>
                  </div>
                  <Switch id="enable-auto-invest" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium mb-3">Entity Type</h4>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <input type="checkbox" id="entity-fpo" className="mr-2" defaultChecked />
                        <label htmlFor="entity-fpo" className="text-sm">FPO (Farmer Producer Organization)</label>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" id="entity-trader" className="mr-2" defaultChecked />
                        <label htmlFor="entity-trader" className="text-sm">Trader</label>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" id="entity-farmer" className="mr-2" />
                        <label htmlFor="entity-farmer" className="text-sm">Individual Farmer</label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium mb-3">Loan Type</h4>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <input type="checkbox" id="loan-invoice" className="mr-2" defaultChecked />
                        <label htmlFor="loan-invoice" className="text-sm">Invoice Discounting</label>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" id="loan-warehouse" className="mr-2" defaultChecked />
                        <label htmlFor="loan-warehouse" className="text-sm">Warehouse Receipt</label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium mb-3">Risk Tier (Allowed)</h4>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <input type="checkbox" id="tier-1" className="mr-2" defaultChecked />
                        <label htmlFor="tier-1" className="text-sm">Tier 1 (Low Risk)</label>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" id="tier-2" className="mr-2" defaultChecked />
                        <label htmlFor="tier-2" className="text-sm">Tier 2 (Moderate Risk)</label>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" id="tier-3" className="mr-2" />
                        <label htmlFor="tier-3" className="text-sm">Tier 3 (Higher Risk)</label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium mb-3">Tenure Range</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm block mb-1">Minimum Tenure</label>
                        <Select defaultValue="15">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="15">15 days</SelectItem>
                            <SelectItem value="30">30 days</SelectItem>
                            <SelectItem value="45">45 days</SelectItem>
                            <SelectItem value="60">60 days</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm block mb-1">Maximum Tenure</label>
                        <Select defaultValue="90">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="90">90 days</SelectItem>
                            <SelectItem value="120">120 days</SelectItem>
                            <SelectItem value="180">180 days</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-3">Minimum IRR</h4>
                  <Select defaultValue="12">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="11">11%</SelectItem>
                      <SelectItem value="12">12%</SelectItem>
                      <SelectItem value="13">13%</SelectItem>
                      <SelectItem value="14">14%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-3">Allocation per Deal</h4>
                  <Select defaultValue="25000">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10000">₹10,000</SelectItem>
                      <SelectItem value="25000">₹25,000</SelectItem>
                      <SelectItem value="50000">₹50,000</SelectItem>
                      <SelectItem value="100000">₹1,00,000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between border-t pt-4">
                  <div>
                    <h4 className="font-medium">Maximum Monthly Investment</h4>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      Total amount to invest via auto-invest per month
                    </p>
                  </div>
                  <div className="w-32">
                    <Input defaultValue="500000" />
                  </div>
                </div>

                <div className="pt-4">
                  <Button onClick={() => handleSave("Investment preferences")}>
                    Save Preferences
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
          
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Manage how and when you receive alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-4">Email Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="emailNewInvoice">New Invoice Authentication Requests</Label>
                        <Switch id="emailNewInvoice" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="emailFinancingOffers">New Financing Offers</Label>
                        <Switch id="emailFinancingOffers" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="emailUpcomingPayments">Upcoming Payment Reminders</Label>
                        <Switch id="emailUpcomingPayments" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="emailDocumentUpdates">Document Updates</Label>
                        <Switch id="emailDocumentUpdates" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="emailNewFeatures">Platform Updates & New Features</Label>
                        <Switch id="emailNewFeatures" />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div>
                    <h3 className="font-medium mb-4">SMS Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="smsNewInvoice">New Invoice Authentication Requests</Label>
                        <Switch id="smsNewInvoice" />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="smsFinancingOffers">New Financing Offers</Label>
                        <Switch id="smsFinancingOffers" />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="smsUpcomingPayments">Upcoming Payment Reminders</Label>
                        <Switch id="smsUpcomingPayments" defaultChecked />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="emailAddress">Email Address for Notifications</Label>
                      <Input id="emailAddress" defaultValue="finance@agripromills.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phoneNumber">Phone Number for SMS</Label>
                      <Input id="phoneNumber" defaultValue="+91 98765 43210" />
                    </div>
                  </div>
                  
                  <Button>Save Preferences</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  );
};

export default Settings;
