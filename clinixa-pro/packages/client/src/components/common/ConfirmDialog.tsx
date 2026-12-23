import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface Props {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** للإجراءات الحساسة (تعطيل، حذف، إيقاف) — بتلوّن زرار التأكيد بلون الخطر بدل الأساسي */
  danger?: boolean;
  pending?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

/**
 * نافذة تأكيد عامة مشتركة — نفس نمط `.modal-overlay`/`.modal` المستخدم في كل
 * مودالات التطبيق، بدل الاعتماد على `window.confirm()` الافتراضي في بعض
 * الشاشات أو تكرار نفس الـJSX في كل مكان محتاج تأكيد قبل إجراء حساس.
 */
export function ConfirmDialog({
  title,
  message,
  confirmLabel,
  cancelLabel,
  danger = false,
  pending = false,
  onConfirm,
  onClose,
}: Props) {
  const { t } = useTranslation();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && !pending) onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose, pending]);

  return (
    <div className="modal-overlay open">
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="confirmDialogTitle" style={{ maxWidth: 420 }}>
        <h2 id="confirmDialogTitle">{title}</h2>
        <p className="modal-sub">{message}</p>

        <div className="modal-foot">
          <button type="button" className="btn btn-secondary" onClick={onClose} disabled={pending}>
            {cancelLabel ?? t('common.cancel')}
          </button>
          <button
            type="button"
            className={danger ? 'btn btn-danger-soft' : 'btn btn-primary'}
            onClick={onConfirm}
            disabled={pending}
          >
            {pending ? <svg className="spinner" width={16} height={16} aria-hidden="true"><use href="#i-loader" /></svg> : null}
            <span>{confirmLabel ?? t('common.confirm')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
