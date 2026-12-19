import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCUMENTS, type LegalDocKey } from '../data/schoolData';

interface LegalModalProps {
  docKey: LegalDocKey | null;
  onClose: () => void;
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docKey) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [docKey, onClose]);

  if (!docKey) return null;

  const doc = LEGAL_DOCUMENTS[docKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140B09]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-sm bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#C49A45]/25 bg-[#FFF4E7] px-6 py-5 sm:px-8">
          <div>
            <h2
              id="legal-modal-title"
              className="font-serif text-3xl font-semibold text-[#760F20]"
            >
              {doc.title}
            </h2>
            <p className="mt-1 text-xs text-[#524A46]">{doc.updated}</p>
          </div>
          <button
            type="button"
            aria-label="Cerrar ventana legal"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#C49A45]/35 text-[#202020] transition-colors hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          <div className="space-y-6">
            {doc.sections.map((section) => (
              <div key={section.heading}>
                <h3 className="font-serif text-xl font-semibold text-[#202020]">
                  {section.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#524A46]">{section.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end border-t border-[#C49A45]/25 bg-[#FFF4E7]/60 px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-sm bg-[#760F20] px-5 py-2 text-sm font-medium text-[#FFF4E7] transition-colors hover:bg-[#590A17]"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
