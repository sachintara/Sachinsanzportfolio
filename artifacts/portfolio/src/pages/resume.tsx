import React from "react";
import { motion } from "framer-motion";
import { Download, FileText, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

// Place your resume PDF at: artifacts/portfolio/public/resume.pdf
// It will be served at /resume.pdf
const RESUME_PDF = "/resume.pdf";

export default function Resume() {
  const [pdfLoaded, setPdfLoaded] = React.useState<boolean | null>(null); // null = loading

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "hsl(var(--background))", fontFamily: "Inter, sans-serif" }}
    >
      {/* Header bar */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between px-6 md:px-12 py-5 border-b"
        style={{
          borderColor: "hsl(var(--border) / 0.5)",
          background: "hsl(var(--card))",
        }}
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
          style={{ color: "hsl(var(--foreground-subtle))" }}
        >
          <ArrowLeft size={15} />
          Back
        </Link>

        <div className="flex items-center gap-2" style={{ color: "hsl(var(--foreground))" }}>
          <FileText size={16} style={{ color: "hsl(var(--primary))" }} />
          <span className="text-sm font-semibold">Resume — Sachin Raj</span>
        </div>

        <a
          href={RESUME_PDF}
          download="Sachin_Raj_Resume.pdf"
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-opacity hover:opacity-80"
          style={{
            background: "hsl(var(--primary))",
            color: "white",
          }}
        >
          <Download size={14} />
          Download
        </a>
      </motion.div>

      {/* PDF viewer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex-1 relative"
        style={{ minHeight: "calc(100vh - 72px)" }}
      >
        {/* Loading state */}
        {pdfLoaded === null && (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            <div className="text-center">
              <div
                className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-4"
                style={{ borderColor: "hsl(var(--primary))", borderTopColor: "transparent" }}
              />
              <p className="text-sm">Loading resume…</p>
            </div>
          </div>
        )}

        {/* Error / placeholder state */}
        {pdfLoaded === false && (
          <div className="absolute inset-0 flex items-center justify-center px-6">
            <div
              className="text-center max-w-sm p-10 rounded-2xl border"
              style={{
                background: "hsl(var(--card))",
                borderColor: "hsl(var(--border) / 0.5)",
              }}
            >
              <FileText size={40} className="mx-auto mb-5" style={{ color: "hsl(var(--primary) / 0.4)" }} />
              <h2 className="text-lg font-semibold mb-2" style={{ color: "hsl(var(--foreground))" }}>
                Resume coming soon
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--foreground-subtle))" }}>
                Upload your PDF to{" "}
                <code
                  className="px-1.5 py-0.5 rounded text-xs"
                  style={{ background: "hsl(var(--muted))", color: "hsl(var(--primary))" }}
                >
                  public/resume.pdf
                </code>{" "}
                and it will appear here automatically.
              </p>
            </div>
          </div>
        )}

        <iframe
          src={RESUME_PDF}
          title="Sachin Raj — Resume"
          className="w-full h-full"
          style={{
            minHeight: "calc(100vh - 72px)",
            border: "none",
            display: pdfLoaded === false ? "none" : "block",
          }}
          onLoad={() => setPdfLoaded(true)}
          onError={() => setPdfLoaded(false)}
        />
      </motion.div>
    </div>
  );
}
