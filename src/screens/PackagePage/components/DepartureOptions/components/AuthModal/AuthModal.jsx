import React, { useEffect, Suspense } from "react";
import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@nextui-org/react";

import Loader from "src/components/custom/Loader";
import Auth from "src/components/custom/Auth";

const AuthModal = ({
  isOpen,
  onOpenChange,
  getPaymentInfo,
  shouldEnablePayment,
  handleSubmit,
  isFormValid,
  packageId,
  userId,
  ...rest
}) => {
  //get logged in users id from supabase

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalBody className="bg-gray-100">
              <Suspense fallback={<Loader />}>
                <Auth classNames="bg-transparent border-none shadow-none" />
              </Suspense>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default AuthModal;
