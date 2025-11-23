import * as React from "react"
import { cn } from "@/lib/utils"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
export interface SessionFormData {
  patientId: string;
  description: string;
  date: string; // ISO string
  duration: number;
  type: SessionType;
  notes?: string;
}

// نوع برای نمایش جلسات در لیست
export interface SessionWithPatient extends Session {
  patient: {
    name: string;
    phone: string;
    doctor: string;
  };
}

// انواع فیلتر برای جلسات
export interface SessionFilters {
  patientId?: string;
  type?: SessionType;
  status?: Session['status'];
  dateFrom?: string;
  dateTo?: string;
}
Textarea.displayName = "Textarea"

export { Textarea }