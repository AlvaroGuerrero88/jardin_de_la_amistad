import type { InscriptionData } from "@/lib/schemas/inscriptionSchema";

// La ficha contiene datos sensibles, así que:
// - el borrador automático vive solo en la pestaña (sobrevive a una recarga);
// - solo queda en el dispositivo si la familia toca "Guardar progreso", y caduca;
// - las firmas nunca se guardan.
const KEY = "ficha-inscripcion-2027-v2";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

export interface InscriptionDraft {
    step: number;
    savedAt: number;
    data: Omit<InscriptionData, "signatures">;
}

function makeDraft(step: number, data: InscriptionData): string {
    const { student, important, guardian1, guardian2, personal } = data;
    const draft: InscriptionDraft = {
        step,
        savedAt: Date.now(),
        data: { student, important, guardian1, guardian2, personal },
    };
    return JSON.stringify(draft);
}

// El navegador puede negar el acceso al almacenamiento (por ejemplo, en modo privado).
function read(getStorage: () => Storage): InscriptionDraft | null {
    try {
        const storage = getStorage();
        const raw = storage.getItem(KEY);
        if (!raw) return null;
        const draft = JSON.parse(raw) as InscriptionDraft;
        if (!draft.data || !(Date.now() - draft.savedAt < MAX_AGE_MS)) {
            storage.removeItem(KEY);
            return null;
        }
        return draft;
    } catch {
        return null;
    }
}

export function loadDraft(): { draft: InscriptionDraft; onDevice: boolean } | null {
    const inTab = read(() => window.sessionStorage);
    const onDevice = read(() => window.localStorage);
    const draft = inTab && (!onDevice || inTab.savedAt >= onDevice.savedAt) ? inTab : onDevice;
    return draft ? { draft, onDevice: onDevice !== null } : null;
}

export function autosaveInTab(step: number, data: InscriptionData) {
    try {
        window.sessionStorage.setItem(KEY, makeDraft(step, data));
    } catch {
        // Sin almacenamiento, la ficha sigue funcionando sin borrador.
    }
}

export function saveOnDevice(step: number, data: InscriptionData): boolean {
    try {
        window.localStorage.setItem(KEY, makeDraft(step, data));
        return true;
    } catch {
        return false;
    }
}

export function clearDraft() {
    for (const getStorage of [() => window.sessionStorage, () => window.localStorage]) {
        try {
            getStorage().removeItem(KEY);
        } catch {
            // Nada que borrar.
        }
    }
}
