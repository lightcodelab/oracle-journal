import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

interface PurchaseVerificationProps {
  deckId: string | null;
  deckName: string;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const PurchaseVerification = ({
  deckId,
  deckName,
  isOpen,
  onClose,
  onSuccess,
}: PurchaseVerificationProps) => {
  const [isPremium, setIsPremium] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [orderKey, setOrderKey] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleVerify = async () => {
    if (!deckId) return;

    if (!orderId.trim() || !orderKey.trim()) {
      toast({
        title: "Order number needed",
        description: "Please enter both the order number and the order key from your purchase.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('verify-woocommerce-purchase', {
        body: { deckId, isPremium, orderId: orderId.trim(), orderKey: orderKey.trim() },
      });

      if (error) throw error;

      if (data.verified) {
        toast({
          title: "Success!",
          description: "Purchase verified. You now have access to this deck!",
        });
        onSuccess();
        onClose();
      } else {
        toast({
          title: "Purchase not found",
          description: "We couldn't match that order number to a purchase of this deck under your account email. Please check the number, or contact support if you bought it with a different email.",
          variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error('Verification error:', error);
      toast({
        title: "Verification failed",
        description: error.message || "Failed to verify purchase. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Verify Purchase for {deckName}</DialogTitle>
          <DialogDescription>
            Enter the order number from your purchase receipt email and select which version you purchased.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Version Purchased</Label>
            <div className="flex gap-4">
              <Button
                type="button"
                variant={!isPremium ? "default" : "outline"}
                className="flex-1"
                onClick={() => setIsPremium(false)}
              >
                Digital Version
              </Button>
              <Button
                type="button"
                variant={isPremium ? "default" : "outline"}
                className="flex-1"
                onClick={() => setIsPremium(true)}
              >
                Premium Version
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Premium includes embodiment content and guided meditations
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="order-id">Order Number</Label>
            <Input
              id="order-id"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 12345"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              You'll find this in the receipt email from your purchase. It must match your account email address.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="order-key">Order Key</Label>
            <Input
              id="order-key"
              type="text"
              placeholder="e.g. wc_order_AbC123xYz"
              value={orderKey}
              onChange={(e) => setOrderKey(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              This starts with "wc_order_" and appears in the link to your order confirmation or "view order" page.
            </p>
          </div>

          <Button
            onClick={handleVerify}
            disabled={loading}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Verifying...
              </>
            ) : (
              "Verify Purchase"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
