import { useTranslation } from 'react-i18next';
import { ROLES, type Permission } from '@clinixa/shared';
import { PERMISSION_PRESETS } from './permissionPresets';

interface Props {
  allPermissions: readonly Permission[];
  selected: Set<Permission>;
  onChange: (next: Set<Permission>) => void;
}

/** مربع اختيار المجموعة (تحديد الكل/إلغاء تحديد الكل) — بيعكس حالة "الكل محدد"،
 * "بعض محدد" (indeterminate)، أو "ولا حاجة محددة"، وده مش متاح كـ prop عادي على
 * <input> في React فبيتظبط عن طريق ref مباشرة على عنصر الـDOM. */
function GroupSelectAllCheckbox({ allChecked, someChecked, onToggle }: { allChecked: boolean; someChecked: boolean; onToggle: (checked: boolean) => void }) {
  return (
    <input
      type="checkbox"
      checked={allChecked}
      ref={(el) => {
        if (el) el.indeterminate = !allChecked && someChecked;
      }}
      onChange={(e) => onToggle(e.target.checked)}
    />
  );
}

/** قائمة صلاحيات مجمّعة بحسب موديولها (pat/att/pay/inv/admin) — مستخدمة في مودالَي إضافة موظف وتعديل الصلاحيات. */
export function PermissionsChecklist({ allPermissions, selected, onChange }: Props) {
  const { t } = useTranslation();

  const groups = new Map<string, Permission[]>();
  for (const permission of allPermissions) {
    const groupKey = permission.split('.')[0];
    if (!groups.has(groupKey)) groups.set(groupKey, []);
    groups.get(groupKey)!.push(permission);
  }

  function toggle(permission: Permission, checked: boolean) {
    const next = new Set(selected);
    if (checked) next.add(permission);
    else next.delete(permission);
    onChange(next);
  }

  function toggleGroup(groupPermissions: Permission[], checked: boolean) {
    const next = new Set(selected);
    for (const permission of groupPermissions) {
      if (checked) next.add(permission);
      else next.delete(permission);
    }
    onChange(next);
  }

  return (
    <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
      <div>
        <div style={{ fontSize: 'var(--text-caption)', fontWeight: 700, color: 'var(--color-text-secondary)', marginBottom: 6 }}>
          {t('admin.employees.presets.label')}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          {ROLES.map((role) => (
            <button
              key={role}
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onChange(new Set(PERMISSION_PRESETS[role]))}
            >
              {t(`shell.roles.${role}`)}
            </button>
          ))}
        </div>
      </div>

      {[...groups.entries()].map(([groupKey, groupPermissions]) => {
        const checkedCount = groupPermissions.filter((p) => selected.has(p)).length;
        const allChecked = checkedCount === groupPermissions.length;
        const someChecked = checkedCount > 0;
        return (
          <div key={groupKey}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                <GroupSelectAllCheckbox
                  allChecked={allChecked}
                  someChecked={someChecked}
                  onToggle={(checked) => toggleGroup(groupPermissions, checked)}
                />
                <span style={{ fontSize: 'var(--text-caption)', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
                  {t(`admin.employees.groups.${groupKey}`)}
                </span>
              </label>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
              {groupPermissions.map((permission) => (
                <label key={permission} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 'var(--text-body-sm)' }}>
                  <input
                    type="checkbox"
                    checked={selected.has(permission)}
                    onChange={(e) => toggle(permission, e.target.checked)}
                  />
                  <span>{t(`admin.employees.permissions.${permission}`)}</span>
                </label>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
