import { useCallback, useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';
import { DEFAULT_WISH, THEMES, type WishData } from './lib/wishData';
import {
  copyTextSafely,
  decodeWishFromHash,
  decodeWishFromHashAsync,
  deleteSavedWish,
  encodeWishToUrlAsync,
  isCompressedWishHash,
  loadDraft,
  loadSavedWishes,
  sanitizeWish,
  saveCreatedWish,
  saveDraft,
  type SavedWishEntry,
} from './lib/share';
import { audioEngine } from './lib/audio';
import { PastelBackdrop } from './components/PastelBackdrop';
import { CelebrationBurst, type BurstKind, type BurstTrigger } from './components/CelebrationBurst';
import { WishCreator } from './components/WishCreator';
import { WishViewer } from './components/WishViewer';
import { SavedWishesSheet } from './components/SavedWishesSheet';

type AppMode = 'create' | 'preview' | 'receive';

export default function App() {
  const [incomingWish, setIncomingWish] = useState<WishData | null>(() => {
    if (typeof window === 'undefined') return null;
    return decodeWishFromHash(window.location.hash);
  });

  const [decodingLink, setDecodingLink] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return isCompressedWishHash(window.location.hash);
  });

  const [mode, setMode] = useState<AppMode>(() => (incomingWish ? 'receive' : 'create'));
  const [draft, setDraft] = useState<WishData>(() => {
    if (typeof window === 'undefined') return DEFAULT_WISH;
    return loadDraft() ?? DEFAULT_WISH;
  });
  const [savedUrl, setSavedUrl] = useState<string | null>(null);
  const [savedEntries, setSavedEntries] = useState<SavedWishEntry[]>(() => {
    if (typeof window === 'undefined') return [];
    return loadSavedWishes();
  });
  const [savedSheetOpen, setSavedSheetOpen] = useState(false);
  const [burst, setBurst] = useState<BurstTrigger | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const activeWish = mode === 'receive' && incomingWish ? incomingWish : draft;
  const activeTheme = THEMES[activeWish.theme];

  // Decode compressed #wz= hash on initial boot
  useEffect(() => {
    if (!decodingLink) return;
    let cancelled = false;
    void decodeWishFromHashAsync(window.location.hash).then((decoded) => {
      if (cancelled) return;
      if (decoded) {
        setIncomingWish(decoded);
        setMode('receive');
      }
      setDecodingLink(false);
    });
    return () => {
      cancelled = true;
    };
  }, [decodingLink]);

  useEffect(() => {
    if (mode === 'create') {
      saveDraft(draft);
    }
  }, [draft, mode]);

  useEffect(() => {
    const handleHashChange = () => {
      void decodeWishFromHashAsync(window.location.hash).then((decoded) => {
        if (decoded) {
          audioEngine.stopMusic();
          setIncomingWish(decoded);
          setMode('receive');
          window.scrollTo({ top: 0 });
        }
      });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', activeTheme.themeColorHex);
    }
  }, [activeTheme.themeColorHex]);

  const triggerBurst = useCallback((kind: BurstKind) => {
    setBurst({ id: Date.now() + Math.floor(Math.random() * 1000), kind });
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  const handleGenerateLink = useCallback(async () => {
    const clean = sanitizeWish(draft);
    const url = await encodeWishToUrlAsync(clean);
    setSavedUrl(url);
    const nextSaved = saveCreatedWish(clean, url);
    setSavedEntries(nextSaved);
    return url;
  }, [draft]);

  const handleCreateOwn = useCallback(() => {
    audioEngine.stopMusic();
    setIncomingWish(null);
    setSavedUrl(null);
    setMode('create');
    if (window.location.hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleResetForNew = useCallback(() => {
    setDraft(DEFAULT_WISH);
    setSavedUrl(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCopySaved = useCallback(
    async (url: string) => {
      const ok = await copyTextSafely(url);
      showToast(ok ? 'Link copied!' : 'Could not copy link');
    },
    [showToast]
  );

  const handlePreviewSaved = useCallback((entry: SavedWishEntry) => {
    setSavedSheetOpen(false);
    setIncomingWish(entry.wish);
    setMode('receive');
    window.scrollTo({ top: 0 });
  }, []);

  const handleDeleteSaved = useCallback((id: string) => {
    setSavedEntries(deleteSavedWish(id));
  }, []);

  return (
    <div className="relative min-h-[100dvh] flex flex-col">
      <PastelBackdrop theme={activeTheme} />
      <CelebrationBurst trigger={burst} colors={activeTheme.confetti} />

      <header
        className="relative lg:sticky lg:top-0 z-30 pt-safe px-4 sm:px-6 pb-2.5 backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(255, 252, 253, 0.78)',
          borderBottom: `1px solid ${activeTheme.cardBorder}`,
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 min-h-[44px]">
          <button
            type="button"
            onClick={handleCreateOwn}
            className="touch-btn font-display text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
            style={{ color: activeTheme.ink }}
          >
            Wishyy
          </button>

          {mode === 'create' && savedEntries.length > 0 && (
            <button
              type="button"
              onClick={() => setSavedSheetOpen(true)}
              className="touch-btn min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              style={{
                backgroundColor: activeTheme.accentSoft,
                color: activeTheme.accent,
              }}
            >
              <Bookmark className="w-3.5 h-3.5" />
              My wishes ({savedEntries.length})
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {decodingLink ? (
          <div className="flex-1 flex items-center justify-center px-6 py-16 text-center">
            <p className="font-display text-xl font-medium animate-pulse" style={{ color: activeTheme.inkMuted }}>
              Opening your Wishyy envelope...
            </p>
          </div>
        ) : mode === 'receive' && incomingWish ? (
          <WishViewer
            wish={incomingWish}
            onCreateOwn={handleCreateOwn}
            onTriggerBurst={triggerBurst}
          />
        ) : mode === 'preview' ? (
          <WishViewer
            wish={draft}
            isPreview
            onExitPreview={() => setMode('create')}
            onCreateOwn={handleCreateOwn}
            onTriggerBurst={triggerBurst}
          />
        ) : (
          <WishCreator
            wish={draft}
            onChange={setDraft}
            onGenerateLink={handleGenerateLink}
            onPreviewWish={() => {
              audioEngine.stopMusic();
              setMode('preview');
              window.scrollTo({ top: 0 });
            }}
            onTriggerBurst={triggerBurst}
            savedUrl={savedUrl}
            onResetForNew={handleResetForNew}
            onClearSavedUrl={() => setSavedUrl(null)}
          />
        )}
      </main>

      <SavedWishesSheet
        open={savedSheetOpen}
        entries={savedEntries}
        theme={activeTheme}
        onClose={() => setSavedSheetOpen(false)}
        onCopy={handleCopySaved}
        onPreview={handlePreviewSaved}
        onDelete={handleDeleteSaved}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-2xl text-sm font-semibold shadow-lg animate-pop-in whitespace-nowrap"
          style={{
            backgroundColor: activeTheme.ink,
            color: '#ffffff',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
