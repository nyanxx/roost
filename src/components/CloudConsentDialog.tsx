import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface CloudConsentDialogProps {
  open: boolean
  destination: string
  onCancel: () => void
  onConfirm: () => void
}

export function CloudConsentDialog({ open, destination, onCancel, onConfirm }: CloudConsentDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onCancel()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Connect {destination}</DialogTitle>
          <DialogDescription>
            Roost will ask {destination} for permission to create and manage files only inside a
            dedicated "Roost Backups" folder it creates there. It can't see or touch anything else
            in your account. You'll be sent to {destination}'s own sign-in screen next.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={onConfirm}>Continue</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
