import { useState, useEffect } from "react";
import { useWallet } from "@aptos-labs/wallet-adapter-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Spinner } from "./ui/spinner";
import { MODULE_ADDRESS } from "@/constants";
import { getAllResorts } from "@/view-functions/getAllResorts";
import { ResortInfo } from "@/view-functions/getResortInfo";

export function ResortSection() {
  const { signAndSubmitTransaction } = useWallet();
  const [loading, setLoading] = useState<string | null>(null);
  const [resorts, setResorts] = useState<ResortInfo[]>([]);
  const [formData, setFormData] = useState({
    name: "Luxury Beach Resort",
    location: "Maldives",
    description: "A beautiful overwater villa resort with stunning ocean views",
    imageUri: "https://example.com/resort1.jpg",
    totalInvestment: "1000",
    minimumInvestment: "100",
  });

  const loadResorts = async () => {
    try {
      const resortsData = await getAllResorts();
      setResorts(resortsData);
    } catch (error) {
      console.error("Error loading resorts:", error);
    }
  };

  useEffect(() => {
    loadResorts();
  }, []);

  const createResort = async () => {
    if (!formData.name || !formData.location || !formData.totalInvestment) {
      alert("Please fill in all required fields");
      return;
    }

    setLoading("create-resort");
    try {
      const transaction = {
        data: {
          function: `${MODULE_ADDRESS}::resort_registry::create_resort`,
          functionArguments: [
            formData.name,
            formData.location,
            formData.description,
            formData.imageUri,
            (parseFloat(formData.totalInvestment) * 1_000_000).toString(), // Convert to smallest units
            (parseFloat(formData.minimumInvestment) * 1_000_000).toString(),
          ],
        },
      };

      // @ts-ignore
      const response = await signAndSubmitTransaction(transaction);
      console.log("✅ Resort created:", response);
      alert("Resort created successfully!");

      // Reload resorts
      setTimeout(loadResorts, 2000);
    } catch (error) {
      console.error("❌ Error creating resort:", error);
      alert("Error creating resort: " + (error as Error).message);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6">
      {/* Create Resort Form */}
      <Card>
        <CardHeader>
          <CardTitle>Create New Resort</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Resort Name*</label>
            <Input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Luxury Beach Resort"
              className="bg-black text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Location*</label>
            <Input
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Maldives"
              className="bg-black text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <Input
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Resort description..."
              className="bg-black text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Image URI</label>
            <Input
              value={formData.imageUri}
              onChange={(e) => setFormData({ ...formData, imageUri: e.target.value })}
              placeholder="https://example.com/image.jpg"
              className="bg-black text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Total Investment Cap*</label>
              <Input
                type="number"
                value={formData.totalInvestment}
                onChange={(e) => setFormData({ ...formData, totalInvestment: e.target.value })}
                placeholder="1000"
                className="bg-black text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Minimum Investment*</label>
              <Input
                type="number"
                value={formData.minimumInvestment}
                onChange={(e) => setFormData({ ...formData, minimumInvestment: e.target.value })}
                placeholder="100"
                className="bg-black text-white"
              />
            </div>
          </div>

          <Button onClick={createResort} disabled={loading === "create-resort"} className="w-full" variant="outline">
            {loading === "create-resort" ? (
              <>
                <Spinner className="mr-2" />
                Creating Resort...
              </>
            ) : (
              "Create Resort"
            )}
          </Button>

          <p className="text-sm text-gray-600">💡 Values are in RESORT tokens</p>
        </CardContent>
      </Card>

      {/* Resort List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Existing Resorts
            <Button onClick={loadResorts} variant="outline" size="sm">
              Refresh
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {resorts.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No resorts found. Create one to get started!</p>
          ) : (
            <div className="space-y-4">
              {resorts.map((resort, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-2">
                  <h4 className="font-semibold">{resort.name}</h4>
                  <img src={resort.imageUri} alt={resort.name} className="w-full h-48 object-cover rounded-lg" />
                  <p className="text-sm text-gray-600">📍 {resort.location}</p>
                  <p className="text-sm">{resort.description}</p>

                  <div className="flex justify-between text-sm">
                    <span>Market Cap: {resort.totalInvestmentNeeded} RESORT</span>
                    <span>Raised: {resort.currentInvestment} RESORT</span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{
                        width: `${Math.min((resort.currentInvestment / resort.totalInvestmentNeeded) * 100, 100)}%`,
                      }}
                    />
                  </div>

                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Min: {resort.minimumInvestment} RESORT</span>
                    <span>{((resort.currentInvestment / resort.totalInvestmentNeeded) * 100).toFixed(1)}% funded</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
