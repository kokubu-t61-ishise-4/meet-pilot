import { useState, useCallback } from 'react';
import {
  Header,
  SettingsModal,
  TranscriptPanel,
  SummaryPanel,
  SupportPanel,
  MobileTabBar,
  DesktopTabBar,
} from './components';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { useDarkMode } from './hooks/useDarkMode';
import { useSettings } from './hooks/useSettings';
import { generateSummary, generateSpeechSupport } from './services/groqApi';
import type { TabType, SpeechSupportResponse } from './types';

function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<TabType>('transcript');
  const [desktopRightTab, setDesktopRightTab] = useState<'summary' | 'support'>('summary');

  const [summary, setSummary] = useState('');
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const [support, setSupport] = useState<SpeechSupportResponse | null>(null);
  const [supportLoading, setSupportLoading] = useState(false);
  const [supportError, setSupportError] = useState<string | null>(null);

  const { mode, toggleMode } = useDarkMode();
  const { settings, updateSettings } = useSettings();
  const {
    isRecording,
    isSupported,
    transcript,
    interimTranscript,
    startRecording,
    stopRecording,
    clearTranscript,
    setManualTranscript,
  } = useSpeechRecognition(settings.language);

  const hasApiKey = Boolean(settings.apiKey);
  const hasTranscript = transcript.trim().length > 0;

  const handleGenerateSummary = useCallback(async () => {
    if (!hasApiKey || !hasTranscript) return;

    setSummaryLoading(true);
    setSummaryError(null);

    try {
      const result = await generateSummary(settings.apiKey, transcript);
      setSummary(result);
    } catch (err) {
      setSummaryError(err instanceof Error ? err.message : '要約の生成に失敗しました');
    } finally {
      setSummaryLoading(false);
    }
  }, [hasApiKey, hasTranscript, settings.apiKey, transcript]);

  const handleGenerateSupport = useCallback(async () => {
    if (!hasApiKey || !hasTranscript) return;

    setSupportLoading(true);
    setSupportError(null);

    try {
      const result = await generateSpeechSupport(settings.apiKey, transcript);
      setSupport(result);
    } catch (err) {
      setSupportError(err instanceof Error ? err.message : '発言サポートの生成に失敗しました');
    } finally {
      setSupportLoading(false);
    }
  }, [hasApiKey, hasTranscript, settings.apiKey, transcript]);

  const handleClearTranscript = useCallback(() => {
    clearTranscript();
    setSummary('');
    setSupport(null);
    setSummaryError(null);
    setSupportError(null);
  }, [clearTranscript]);

  const openSettings = useCallback(() => setSettingsOpen(true), []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Header
        mode={mode}
        onToggleTheme={toggleMode}
        onOpenSettings={openSettings}
      />

      {/* Mobile Layout */}
      <div className="flex-1 flex flex-col md:hidden">
        <MobileTabBar activeTab={mobileTab} onTabChange={setMobileTab} />
        <div className="flex-1 p-4 overflow-hidden">
          {mobileTab === 'transcript' && (
            <TranscriptPanel
              transcript={transcript}
              interimTranscript={interimTranscript}
              isRecording={isRecording}
              isSupported={isSupported}
              onStartRecording={startRecording}
              onStopRecording={stopRecording}
              onTranscriptChange={setManualTranscript}
            />
          )}
          {mobileTab === 'summary' && (
            <SummaryPanel
              summary={summary}
              isLoading={summaryLoading}
              error={summaryError}
              hasApiKey={hasApiKey}
              hasTranscript={hasTranscript}
              onGenerate={handleGenerateSummary}
              onOpenSettings={openSettings}
            />
          )}
          {mobileTab === 'support' && (
            <SupportPanel
              support={support}
              isLoading={supportLoading}
              error={supportError}
              hasApiKey={hasApiKey}
              hasTranscript={hasTranscript}
              onGenerate={handleGenerateSupport}
              onOpenSettings={openSettings}
            />
          )}
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex flex-1 overflow-hidden">
        <div className="w-1/2 border-r border-gray-200 dark:border-gray-700 p-4">
          <TranscriptPanel
            transcript={transcript}
            interimTranscript={interimTranscript}
            isRecording={isRecording}
            isSupported={isSupported}
            onStartRecording={startRecording}
            onStopRecording={stopRecording}
            onTranscriptChange={setManualTranscript}
          />
        </div>
        <div className="w-1/2 p-4 flex flex-col overflow-hidden">
          <DesktopTabBar activeTab={desktopRightTab} onTabChange={setDesktopRightTab} />
          <div className="flex-1 overflow-hidden">
            {desktopRightTab === 'summary' && (
              <SummaryPanel
                summary={summary}
                isLoading={summaryLoading}
                error={summaryError}
                hasApiKey={hasApiKey}
                hasTranscript={hasTranscript}
                onGenerate={handleGenerateSummary}
                onOpenSettings={openSettings}
              />
            )}
            {desktopRightTab === 'support' && (
              <SupportPanel
                support={support}
                isLoading={supportLoading}
                error={supportError}
                hasApiKey={hasApiKey}
                hasTranscript={hasTranscript}
                onGenerate={handleGenerateSupport}
                onOpenSettings={openSettings}
              />
            )}
          </div>
        </div>
      </div>

      <SettingsModal
        isOpen={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onUpdate={updateSettings}
        onClearTranscript={handleClearTranscript}
      />
    </div>
  );
}

export default App;
