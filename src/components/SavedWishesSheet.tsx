import { useEffect } from 'react';
import { Copy, ExternalLink, Trash2, X } from 'lucide-react';
import { CHARACTERS, THEMES, type ThemePalette } from '../lib/wishData';
import { type SavedWishEntry } from '../lib/share';
import { SafeImage } from './SafeImage';

interface SavedWishesSheetProps {
  open: boolean;
  entries: SavedWishEntry[];
  theme: ThemePalette;
  onClose: () => void;
  onCopy: (url: string) => void;
  onPreview: (entry: SavedWishEntry) => void;
  onDelete: (id: string) => void;
}

export function SavedWishesSheet({
  open,
  entries,
  theme,
  onClose,
  onCopy,
  onPreview,
  onDelete,
}: SavedWishesSheetProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/35 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-wishes-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[82dvh] flex flex-col rounded-t-3xl sm:rounded-3xl shadow-2xl animate-pop-in overflow-hidden"
        style={{
          backgroundColor: theme.cardBg,
          border: `1px solid ${theme.cardBorder}`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-black/10 mx-auto mt-3 sm:hidden" aria-hidden="true" />
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: `1px solid ${theme.cardBorder}` }}
        >
          <div>
            <h2
              id="saved-wishes-title"
              className="font-display text-xl font-semibold"
              style={{ color: theme.ink }}
            >
              My saved wishes
            </h2>
            <p className="text-xs mt-0.5" style={{ color: theme.inkMuted }}>
              Saved privately on this device
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved wishes"
            className="touch-btn min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center hover:bg-black/5 cursor-pointer"
            style={{ color: theme.inkMuted }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4 pb-safe space-y-3">
          {entries.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-lg font-medium mb-1" style={{ color: theme.ink }}>
                No wishes yet
              </p>
              <p className="text-sm" style={{ color: theme.inkMuted }}>
                When you create a link, it will appear here so you can copy it anytime.
              </p>
            </div>
          ) : (
            entries.map((entry) => {
              const char = CHARACTERS[entry.wish.character];
              const t = THEMES[entry.wish.theme];
              const dateText = new Date(entry.createdAt).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
              });
              return (
                <div
                  key={entry.id}
                  className="flex items-center gap-3.5 p-3 rounded-2xl"
                  style={{
                    backgroundColor: '#ffffff',
                    border: `1px solid ${theme.cardBorder}`,
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-xl overflow-hidden shrink-0"
                    style={{ backgroundColor: char.bgTint }}
                  >
                    <SafeImage
                      src={char.image}
                      alt={char.name}
                      className="w-full h-full object-cover"
                      fallbackBg={char.bgTint}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold truncate" style={{ color: theme.ink }}>
                      For {entry.wish.recipient || 'Someone special'}
                    </p>
                    <p className="text-xs truncate mt-0.5" style={{ color: theme.inkMuted }}>
                      {t.name}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {entry.wish.gifts.length} gifts
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      {dateText}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onCopy(entry.url)}
                      aria-label="Copy link"
                      className="touch-btn min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center hover:bg-black/5 cursor-pointer"
                      style={{ color: theme.accent }}
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onPreview(entry)}
                      aria-label="Preview wish"
                      className="touch-btn min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center hover:bg-black/5 cursor-pointer"
                      style={{ color: theme.ink }}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(entry.id)}
                      aria-label="Delete saved wish"
                      className="touch-btn min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center hover:bg-rose-50 text-rose-500 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
