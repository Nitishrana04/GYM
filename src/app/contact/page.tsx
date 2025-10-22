
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle>Contact Us</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>This is the placeholder page for Contact Us.</p>
          <p>Please replace this content with your actual contact information or a contact form.</p>
        </CardContent>
      </Card>
    </main>
  );
}
