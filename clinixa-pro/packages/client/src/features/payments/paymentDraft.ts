import type { PaymentMethod } from '@clinixa/shared';

/**
 * مسودة دفعة محلية — مربوطة بهوية الموظف **والمريض** معًا عن طريق المفتاح
 * نفسه، مش فلترة بعد القراءة: `clinixa.paymentDraft.<employeeId>.<patientId>`.
 * يعني مستحيل موظف يشوف مسودة موظف تاني، ومستحيل مسودة مريض تظهر لمريض تاني.
 *
 * ⚠ localStorage مش وسيلة حماية أو خصوصية — تخزين محلي عادي ممكن أي حد نفس
 * الجهاز يوصله. الحماية هنا غرضها منع التداخل/الخلط بين المستخدمين، مش تأمين
 * البيانات.
 *
 * المسودة **مش سجل مالي** ولا بتتحول لدفعة فعلية إلا بعد نجاح الحفظ الحقيقي
 * من الباك (راجع `AddPaymentModal.tsx` — بتتمسح جوّه `res.ok === true` بس).
 */
const DRAFT_TTL_MS = 2 * 60 * 60 * 1000; // ساعتين

export interface PaymentDraft {
  amount: string;
  method: PaymentMethod;
  savedAt: number;
}

function draftKey(employeeId: string, patientId: string): string {
  return `clinixa.paymentDraft.${employeeId}.${patientId}`;
}

export function readPaymentDraft(employeeId: string | undefined, patientId: string): PaymentDraft | null {
  if (!employeeId) return null;
  try {
    const raw = localStorage.getItem(draftKey(employeeId, patientId));
    if (!raw) return null;
    const draft = JSON.parse(raw) as PaymentDraft;
    if (Date.now() - draft.savedAt > DRAFT_TTL_MS) {
      localStorage.removeItem(draftKey(employeeId, patientId));
      return null;
    }
    return draft;
  } catch {
    return null;
  }
}

export function savePaymentDraft(employeeId: string | undefined, patientId: string, draft: Omit<PaymentDraft, 'savedAt'>): void {
  if (!employeeId) return;
  try {
    localStorage.setItem(draftKey(employeeId, patientId), JSON.stringify({ ...draft, savedAt: Date.now() }));
  } catch {
    // localStorage ممكن يكون مقفول (وضع خاص متشدد) — مفيش داعي نكسر الفورم عشانه
  }
}

export function clearPaymentDraft(employeeId: string | undefined, patientId: string): void {
  if (!employeeId) return;
  try {
    localStorage.removeItem(draftKey(employeeId, patientId));
  } catch {
    // كما فوق
  }
}
