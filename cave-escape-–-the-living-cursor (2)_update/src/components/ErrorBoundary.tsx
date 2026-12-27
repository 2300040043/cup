import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const message =
      error instanceof Error
        ? error.message || 'An unexpected rendering error occurred.'
        : 'An unexpected rendering error occurred.';
    return { hasError: true, message };
  }

  public componentDidCatch(error: unknown, info: ErrorInfo): void {
    console.error('[App ErrorBoundary] Caught runtime error:', error, info.componentStack);
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  public render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-6"
        style={{ background: 'radial-gradient(circle at 50% 40%, #0f1b33 0%, #070b14 72%)', color: '#f1f5f9' }}
      >
        <div
          className="w-full max-w-md rounded-2xl border p-6 text-center shadow-2xl"
          style={{ backgroundColor: '#0c1426', borderColor: 'rgba(255,255,255,0.14)' }}
        >
          <h1 className="font-display text-xl font-extrabold text-white mb-2">
            Something Went Wrong
          </h1>
          <p className="text-sm text-slate-300 mb-3">
            Flying Eyeball ran into a startup or display error. Reloading usually fixes this right away.
          </p>
          {this.state.message && (
            <p className="text-xs font-mono text-rose-300/90 bg-rose-950/40 border border-rose-400/20 rounded-lg px-3 py-2 mb-4 break-words">
              {this.state.message}
            </p>
          )}
          <button
            type="button"
            onClick={this.handleReload}
            className="px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-display font-extrabold text-sm tracking-wide cursor-pointer"
          >
            Reload Game
          </button>
        </div>
      </div>
    );
  }
}
