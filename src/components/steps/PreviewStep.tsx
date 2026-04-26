import { saveAs } from 'file-saver';
import JSZip from 'jszip';

interface PreviewStepProps {
  soul: string;
  profile: string;
  agentName: string;
}

const copyToClipboard = async (content: string) => {
  await navigator.clipboard.writeText(content);
};

const downloadZip = async (soul: string, profile: string, agentName: string) => {
  const zip = new JSZip();
  const folderName = agentName.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-') || 'agent';
  const folder = zip.folder(`agents/${folderName}`);

  folder?.file('SOUL.md', soul);
  folder?.file('PROFILE.md', profile);

  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, `${folderName}-openclaw-agent.zip`);
};

const PreviewPanel = ({ title, content }: { title: string; content: string }) => (
  <section className="overflow-hidden rounded-xl border border-github-border bg-github-bg">
    <div className="flex items-center justify-between border-b border-github-border bg-github-subtle px-4 py-3">
      <h3 className="font-mono text-sm font-semibold text-github-text">{title}</h3>
      <button className="btn btn-secondary py-1 text-xs" onClick={() => void copyToClipboard(content)}>
        Copy
      </button>
    </div>
    <pre className="max-h-96 overflow-auto p-4 font-mono text-sm leading-6 text-github-text">
      <code>{content}</code>
    </pre>
  </section>
);

export const PreviewStep = ({ soul, profile, agentName }: PreviewStepProps) => (
  <div className="space-y-5">
    <div className="rounded-xl border border-github-accent/30 bg-github-accent/10 p-4 text-sm text-blue-100">
      Review the generated files, copy either file, or download both as a ZIP with the OpenClaw agent folder structure.
    </div>
    <div className="grid gap-5 lg:grid-cols-2">
      <PreviewPanel title="SOUL.md" content={soul} />
      <PreviewPanel title="PROFILE.md" content={profile} />
    </div>
    <button className="btn btn-primary w-full sm:w-auto" onClick={() => void downloadZip(soul, profile, agentName)}>
      Download ZIP
    </button>
  </div>
);
