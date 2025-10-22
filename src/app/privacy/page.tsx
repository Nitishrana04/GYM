
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Privacy Policy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>This is the placeholder page for the Privacy Policy.</p>
          <p>Please replace this content with your actual Privacy Policy.</p>
        </CardContent>
      </Card>
    </main>
  );
}
