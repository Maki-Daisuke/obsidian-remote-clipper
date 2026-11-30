/**
 * Outcome of processing a URL, used by the bot to provide feedback
 * (reactions, and a specific error message when saving failed).
 */
export type ProcessResult =
    | { status: "success" }
    | { status: "warning" }
    | { status: "error"; reason: string };

/**
 * Generic Bot interface for various chat platforms.
 */
export interface Bot extends AsyncDisposable {
    /** Gracefully shuts down the bot. Alias for [Symbol.asyncDispose]. */
    destroy(): Promise<void>;
}
