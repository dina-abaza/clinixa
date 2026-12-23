import type { EmployeeRole, Permission } from '@clinixa/shared';

/**
 * قوالب جاهزة لصلاحيات الموظفين — نقطة بداية سريعة بس، مش دور جديد في قاعدة
 * البيانات ولا قيد بيتفرض بعد كده: الموظف بياخد نسخة من الصلاحيات دي في
 * لحظة الضغط على القالب، وبعدين قابلة للتعديل يدويًا بالكامل زي أي اختيار
 * عادي (تحديد/إلغاء أي صلاحية فردية أو مجموعة كاملة).
 */
export const PERMISSION_PRESETS: Record<EmployeeRole, readonly Permission[]> = {
  doctor: [
    'pat.view', 'pat.add', 'pat.edit', 'pat.off',
    'att.view', 'att.add', 'att.edit', 'att.done',
    'pay.view', 'pay.add', 'pay.edit',
    'inv.view',
    'admin.view',
  ],
  nurse: [
    'pat.view', 'pat.edit',
    'att.view', 'att.add', 'att.edit', 'att.done',
    'pay.view',
    'inv.view',
  ],
  secretary: [
    'pat.view', 'pat.add',
    'att.view', 'att.add',
    'pay.view', 'pay.add',
    'inv.view',
  ],
};
