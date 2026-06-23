import { Mic, MicOff, AlertCircle } from 'lucide-react';

interface TranscriptPanelProps {
  transcript: string;
  interimTranscript: string;
  isRecording: boolean;
  isSupported: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
  onTranscriptChange: (text: string) => void;
}

export function TranscriptPanel({
  transcript,
  interimTranscript,
  isRecording,
  isSupported,
  onStartRecording,
  onStopRecording,
  onTranscriptChange,
}: TranscriptPanelProps) {
  const handleToggleRecording = () => {
    if (isRecording) {
      onStopRecording();
    } else {
      onStartRecording();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        {isSupported ? (
          <button
            type="button"
            onClick={handleToggleRecording}
            className={`btn flex items-center gap-2 ${
              isRecording ? 'btn-danger' : 'btn-primary'
            }`}
            aria-label={isRecording ? '録音停止' : '録音開始'}
          >
            {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
            {isRecording ? '録音停止' : '録音開始'}
          </button>
        ) : (
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <AlertCircle size={20} />
            <span className="text-sm">音声認識非対応ブラウザ</span>
          </div>
        )}

        {isRecording && (
          <div className="flex items-center gap-2" aria-live="polite">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="text-sm text-red-600 dark:text-red-400">録音中</span>
          </div>
        )}
      </div>

      <div className="flex-1 relative">
        <textarea
          className="input h-full resize-none font-mono text-sm"
          value={transcript + interimTranscript}
          onChange={(e) => onTranscriptChange(e.target.value)}
          placeholder={
            isSupported
              ? '録音ボタンを押して会議を文字起こし、または直接入力してください'
              : 'このブラウザは音声認識に対応していません。テキストを直接入力してください'
          }
          aria-label="文字起こしテキスト"
        />
        {interimTranscript && (
          <div className="absolute bottom-2 right-2 text-xs text-gray-400 bg-white/80 dark:bg-gray-800/80 px-2 py-1 rounded">
            認識中...
          </div>
        )}
      </div>
    </div>
  );
}
