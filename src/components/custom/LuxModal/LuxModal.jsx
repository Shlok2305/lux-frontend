import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@nextui-org/react";

export default function LuxModal({
  title,
  bodyContent,
  onAction,
  isOpen,
  onOpenChange,
  actionLabel = "Action",
  closeLabel = "Close",
  modalSize = "md",
  showFooter = true,
  showHeader = true,
  footerContent = false,
  modalClassName = "",
}) {
  return (
    <>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        size={modalSize}
        scrollBehavior="inside"
        className={modalClassName}
      >
        <ModalContent>
          {(onClose) => (
            <>
              {showHeader && (
                <ModalHeader className="flex flex-col gap-1">
                  {title}
                </ModalHeader>
              )}
              <ModalBody>{bodyContent}</ModalBody>
              {showFooter && (
                <ModalFooter>
                  <Button color="danger" variant="light" onPress={onClose}>
                    {closeLabel}
                  </Button>
                  <Button
                    color="warning"
                    onPress={() => {
                      onAction();
                    }}
                  >
                    {actionLabel}
                  </Button>
                </ModalFooter>
              )}

              {footerContent && <ModalFooter>{footerContent}</ModalFooter>}
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
