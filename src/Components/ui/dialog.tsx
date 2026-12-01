import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

import { cn } from "../../utils/utils";

const Dialog = DialogPrimitive.Root;

const DialogTrigger = DialogPrimitive.Trigger;

const DialogPortal = ({ ...props }: DialogPrimitive.DialogPortalProps) => (
  <DialogPrimitive.Portal {...props} />
);
DialogPortal.displayName = DialogPrimitive.Portal.displayName;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-slate-900/25 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 dark:bg-slate-950/80",
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "app-dialog [&[role='dialog']]:p-7 [&[role='dialog']]:[border:1px_solid_#e2e5e9] [&[role='dialog']]:rounded-[20px] [&[role='dialog']]:gap-6 [&[role='dialog']]:text-[#17221f] [&[role='dialog']]:[font-family:'DM_Sans',_sans-serif] [&[role='dialog']]:[box-shadow:0_24px_80px_rgb(15_23_42_/_18%)] [&_input]:min-h-[46px] [&_input]:rounded-[10px] [&_input]:[border:1px_solid_#dfe5e2] [&_input]:bg-[#fbfcfb] [&_input]:shadow-none [&_input]:py-[11px] [&_input]:px-[13px] [&_input]:text-[14px] [&_button[aria-haspopup='listbox']]:min-h-[46px] [&_button[aria-haspopup='listbox']]:rounded-[10px] [&_button[aria-haspopup='listbox']]:[border:1px_solid_#dfe5e2] [&_button[aria-haspopup='listbox']]:bg-[#fbfcfb] [&_button[aria-haspopup='listbox']]:shadow-none [&_button[aria-haspopup='listbox']]:py-[11px] [&_button[aria-haspopup='listbox']]:px-[13px] [&_button[aria-haspopup='listbox']]:text-[14px] [&_button[aria-haspopup='listbox']]:pr-9 [&_button[aria-haspopup='listbox']_span]:ml-0 [&_input::placeholder]:text-[#82908b] [&_:is(input,_button,_a):focus-visible]:[outline:2px_solid_#00796f] [&_:is(input,_button,_a):focus-visible]:[outline-offset:3px] [&_:is(input,_button,_a):focus-visible]:[--tw-ring-color:transparent] [&_[role='option'][data-headlessui-state~='active']]:bg-[#edf7f3] [&_[role='option'][data-headlessui-state~='active']]:text-[#17221f] [&_.text-red-500]:text-[#ad4133] [&_.text-red-500]:text-[12px] [&_.settlement-group-option]:gap-3 [&_.settlement-group-option]:p-4 [&_.settlement-group-option]:bg-[#fbfcfb] max-[479px]:[&[role='dialog']]:p-[22px] max-[479px]:[&[role='dialog']]:rounded-[18px] fixed left-[50%] top-[50%] z-50 grid w-[calc(100%-2rem)] max-h-[85dvh] overflow-y-auto rounded-xl max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-slate-200 bg-white p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg md:w-full dark:border-slate-800 dark:bg-slate-950",
        className,
      )}
      {...props}
    >
      {children}
      <DialogPrimitive.Close className="modal-close flex items-center justify-center w-9 h-9 rounded-full text-[#65736f] [opacity:1] [&:hover]:bg-[#f0f2f5] [&:hover]:text-[#17221f] absolute right-4 top-4 ring-offset-white transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-slate-100 data-[state=open]:text-slate-500 dark:ring-offset-slate-950 dark:focus:ring-slate-300 dark:data-[state=open]:bg-slate-800 dark:data-[state=open]:text-slate-400">
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "modal-header flex flex-row flex-wrap items-center gap-[10px_12px] pr-6 [&_>_*]:mt-0 [&_h2]:[order:0] [&_h2]:max-w-[calc(100%_-_56px)] [&_h2]:[font-family:'Instrument_Serif',_Georgia,_serif] [&_h2]:font-normal [&_h2]:text-[24px] [&_h2]:leading-[1.3] [&_h2]:tracking-[-0.04em] [&_p]:[order:2] [&_p]:[flex-basis:100%] [&_p]:text-[#65736f] [&_p]:text-[14px] [&_p]:leading-[1.6] max-[479px]:[&_h2]:text-[22px] text-left",
      className,
    )}
    {...props}
  />
);
DialogHeader.displayName = "DialogHeader";

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "modal-footer gap-2.5 [border-top:1px_solid_#e8ebef] pt-5 [&_>_*]:ml-0 [&_button]:min-h-[44px] [&_button]:rounded-[10px] [&_button]:py-2.5 [&_button]:px-[18px] max-[479px]:flex-col-reverse max-[479px]:[&_button]:w-full flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className,
    )}
    {...props}
  />
);
DialogFooter.displayName = "DialogFooter";

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className,
    )}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-slate-500 dark:text-slate-400", className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;

const DialogClose = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Close>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Close>
>(({ ...props }, ref) => <DialogPrimitive.Close ref={ref} {...props} />);
DialogClose.displayName = DialogPrimitive.Title.displayName;

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  DialogClose,
};
