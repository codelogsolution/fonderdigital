"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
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
          className="w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold whitespace-nowrap"
          size="lg"
        >
          Reserve Your Slot <span aria-hidden="true">→</span>
        </Button>
        <Button
          href="/contact"
          variant="outline"
          className="w-full sm:w-auto border-2 px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold whitespace-nowrap"
          size="lg"
        >
          Discuss Your Project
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
