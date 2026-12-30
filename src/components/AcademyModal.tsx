import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { UserArchiveState } from '../types/archive';
import { validateAcademyForm } from '../utils/archiveLogic';

interface AcademyModalProps {
  open: boolean;
  era: '1905' | '2026';
  existingEnrollment: UserArchiveState['academyEnrollment'];
  onClose: () => void;
  onSubmitEnrollment: (payload: {
    name: string;
    email: string;
    trade: string;
    era: '1905' | '2026';
  }) => void;
  onClearEnrollment: () => void;
}

export function AcademyModal({
  open,
  era,
  existingEnrollment,
  onClose,
  onSubmitEnrollment,
  onClearEnrollment,
}: AcademyModalProps) {
  const [name, setName] = useState(existingEnrollment?.name ?? '');
  const [email, setEmail] = useState(existingEnrollment?.email ?? '');
  const [trade, setTrade] = useState(
    existingEnrollment?.trade ?? (era === '1905' ? 'Bérkocsis' : 'Szellemi munkás')
  );
  const [errors, setErrors] = useState<{ name?: string; email?: string; trade?: string }>({});

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const is2026 = era === '2026';
  const org = is2026 ? 'Prompt Akadémia' : 'Automobil Akadémia';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateAcademyForm({ name, email, trade });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    onSubmitEnrollment({
      name: name.trim(),
      email: email.trim(),
      trade: trade.trim(),
      era,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="academy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full max-w-md border p-6 sm:p-7 shadow-lg ${
          is2026
            ? 'border-stone-300 bg-white text-stone-900'
            : 'border-[#cbbca5] bg-[#fbf9f5] text-[#1c1917]'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-stone-500">
              {org} · 6 hetes gyakorlati kurzus
            </p>
            <h2
              id="academy-modal-title"
              className="font-display mt-1 text-2xl font-semibold text-stone-900"
            >
              {is2026 ? 'Jelentkezés AI-képzésre' : 'Jelentkezés gépjárművezetői tanfolyamra'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Ablak bezárása"
            className="rounded-sm p-1 text-stone-500 hover:bg-stone-200/70 hover:text-stone-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {existingEnrollment ? (
          <div className="mt-5 space-y-4">
            <div className="flex items-start gap-3 border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-950">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold">
                  Köszönjük, {existingEnrollment.name}!
                </p>
                <p className="text-xs leading-relaxed text-emerald-900">
                  Bejegyzésedet a {existingEnrollment.era === '2026' ? 'Prompt Akadémia' : 'Automobil Akadémia'} nyilvántartásába
                  rögzítettük (szakma: {existingEnrollment.trade}). A titkos csoport adminisztrátorának természetesen nem szóltunk.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={onClearEnrollment}
                className="text-xs text-stone-600 hover:text-stone-900 underline underline-offset-4 cursor-pointer"
              >
                Jelentkezés visszavonása
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-sm bg-stone-900 px-4 py-2 text-xs font-medium text-white hover:bg-stone-800 cursor-pointer"
              >
                Bezárás
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <p className="text-xs leading-relaxed text-stone-600">
              Szatirikus demójelentkezés — adataidat kizárólag a saját böngésződ tárolja.
            </p>

            <div>
              <label
                htmlFor="academy-name"
                className="block text-xs font-medium text-stone-800"
              >
                Teljes név
              </label>
              <input
                id="academy-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={is2026 ? 'Pl. Kovács Ádám' : 'Pl. Kovács József'}
                className="mt-1 w-full rounded-sm border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
              />
              {errors.name && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="academy-email"
                className="block text-xs font-medium text-stone-800"
              >
                {is2026 ? 'E-mail-cím' : 'E-mail / Távírda-cím'}
              </label>
              <input
                id="academy-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nev@pelda.hu"
                className="mt-1 w-full rounded-sm border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
              />
              {errors.email && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="academy-trade"
                className="block text-xs font-medium text-stone-800"
              >
                Jelenlegi foglalkozás
              </label>
              <input
                id="academy-trade"
                type="text"
                value={trade}
                onChange={(e) => setTrade(e.target.value)}
                className="mt-1 w-full rounded-sm border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
              />
              {errors.trade && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.trade}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 cursor-pointer"
              >
                Mégse
              </button>
              <button
                type="submit"
                className={`rounded-sm px-5 py-2 text-xs font-medium text-white cursor-pointer transition-colors ${
                  is2026
                    ? 'bg-[#1e3a8a] hover:bg-[#172f70]'
                    : 'bg-[#78350f] hover:bg-[#5c280b]'
                }`}
              >
                Jelentkezés elküldése
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
