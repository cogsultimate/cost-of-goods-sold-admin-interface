/**
 * VIBE_CODING_STANDARD
 * 
 * -----
 * VERSION_HISTORY:
 * 1.0.0:gemini-1.5-flash (CURRENT) - Initial application of VIBE_CODING_STANDARD directives.
 *                                   - Changed `DotFilled` to `Dot` from `lucide-react`.
 * 
 * -----
 * SECURITY_RISK: LOW - This component is a UI primitive for dropdown menus.
 *                      It does not handle sensitive data or complex logic.
 * INTENT: Provide a customizable and accessible dropdown menu component,
 *         adhering to the application's design system.
 * PROMPTER_INSTRUCTIONS: When modifying, ensure accessibility standards are met
 *                        and that the menu's behavior (e.g., opening, closing, keyboard navigation) is correct.
 * LLM_CONFIDENCE: 100% - Standard UI component.
 */
"use client"

import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"
import { Check, ChevronRight, Dot } from "lucide-react" // Changed DotFilled to Dot

import { cn } from "../../lib/utils.ts" // Adjusted import path

const DropdownMenu = DropdownMenuPrimitive.Root

const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger

const DropdownMenuGroup = DropdownMenuPrimitive.Group

const DropdownMenuPortal = DropdownMenuPrimitive.Portal

const DropdownMenuSub = DropdownMenuPrimitive.Sub

const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup

const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean
  }
>(({ className, inset, children, ...props }, ref) => (
  <DropdownMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent",
      inset && "pl-8",
      className
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-