"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { FiX, FiMaximize2 } from "react-icons/fi";

export function ProfileAvatar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Preview profile photo"
        className="group relative w-20 h-20 rounded-full overflow-hidden border border-border hover:border-accent transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <Image
          src="/profile-pic.jpeg"
          alt="O'Neil Obidiaso"
          width={160}
          height={160}
          quality={95}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
          <FiMaximize2
            className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity"
            aria-hidden="true"
          />
        </span>
      </button>

      <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-md outline-none">
            <Dialog.Title className="sr-only">
              O&apos;Neil Obidiaso Profile Photo
            </Dialog.Title>
            <Dialog.Description className="sr-only">
              Full resolution preview of O&apos;Neil Obidiaso&apos;s profile photo.
            </Dialog.Description>
            <div className="relative rounded-2xl overflow-hidden border border-border bg-card shadow-2xl">
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close photo preview"
                  className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </Dialog.Close>
              <Image
                src="/profile-pic.jpeg"
                alt="O'Neil Obidiaso"
                width={1200}
                height={1600}
                unoptimized
                className="w-full h-auto max-h-[80vh] object-contain"
              />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
