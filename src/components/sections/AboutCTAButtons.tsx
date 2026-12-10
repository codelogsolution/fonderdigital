"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { ScheduleMeetingModal } from "@/components/booking/ScheduleMeetingModal";

export default function AboutCTAButtons() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
        <Button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="w-full sm:w-auto px-5 py-2.5 sm:px-7 sm:py-4 text-sm sm:text-base font-semibold whitespace-nowrap"
          size="lg"
        >
          Talk to us <span aria-hidden="true">→</span>
        </Button>
        <Button
          href="/contact"
          variant="outline"
          className="w-full sm:w-auto border-2 px-5 py-2.5 sm:px-7 sm:py-4 text-sm sm:text-base font-semibold whitespace-nowrap"
          size="lg"
        >
          Discuss your project
        </Button>
      </div>

      <ScheduleMeetingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        serviceName="Book a Call"
      />
    </>
  );
}
