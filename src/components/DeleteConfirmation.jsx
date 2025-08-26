import { Dialog, Button, Portal, CloseButton } from "@chakra-ui/react";

export default function DeleteConfirmation({ alertTitle, handleClick, open, onOpen, onClose }) {
  return (
    <Dialog.Root role="alertdialog" open={open} onOpenChange={(isOpen) => (isOpen ? onOpen() : onClose())}>
      <Portal>
        <Dialog.Backdrop />

        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>{alertTitle}</Dialog.Title>
              <Dialog.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Dialog.CloseTrigger>
            </Dialog.Header>

            <Dialog.Body>Are you sure? You can't undo this action.</Dialog.Body>

            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button onClick={onClose}>Cancel</Button>
              </Dialog.ActionTrigger>
              <Button colorPalette="red" onClick={handleClick} ml="3">
                Delete
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
