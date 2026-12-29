import { useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { EvidenceInspectorPane } from './components/EvidenceInspectorPane';
import { SequenceStudioPane } from './components/SequenceStudioPane';
import { SignalFeedPane } from './components/SignalFeedPane';
import { TopCommandBar } from './components/TopCommandBar';
import { ValuePropModal } from './components/ValuePropModal';
import { useWorkbench } from './hooks/useWorkbench';

export function App() {
  const wb = useWorkbench();
  const [activeView, setActiveView] = useState<'workbench' | 'about'>('workbench');

  return (
    <div className="atelier-shell">
      <TopCommandBar
        activeView={activeView}
        onSelectView={setActiveView}
        accounts={wb.accounts}
        selectedTicker={wb.selectedTicker}
        onSelectTicker={wb.setSelectedTicker}
        tickerQuery={wb.tickerQuery}
        onTickerQueryChange={wb.setTickerQuery}
        searchInputRef={wb.searchInputRef}
        groundingScore={wb.groundingScore}
        unacknowledgedFlags={wb.unacknowledgedFlags}
        recencyWindow={wb.recencyWindow}
        onRecencyChange={wb.setRecencyWindow}
        theme={wb.theme}
        onToggleTheme={wb.toggleTheme}
        density={wb.density}
        onDensityChange={wb.setDensity}
        copiedState={wb.copiedState}
        onCopyMarkdown={() => void wb.copyMarkdown()}
        onExportCsv={wb.exportCsv}
        onOpenValueProp={() => wb.setValuePropModalOpen(true)}
        onReset={wb.resetToFixtures}
      />

      {activeView === 'about' ? (
        <AboutPage />
      ) : (
        <div className="workbench-grid">
          <SignalFeedPane
            companyName={wb.activeBundle.companyName}
            ticker={wb.activeBundle.ticker}
            signals={wb.filteredSignals}
            negativeSignals={wb.negativeSignals}
            activeTypeFilter={wb.signalTypeFilter}
            onTypeFilterChange={wb.setSignalTypeFilter}
            inspectedSignalId={wb.inspectedSignal?.id ?? null}
            onSelectSignal={wb.inspectSignal}
          />

          <SequenceStudioPane
            bundle={wb.activeBundle}
            personas={wb.personas}
            activePersona={wb.activePersona}
            onSelectPersona={wb.setSelectedPersonaId}
            skepticalMode={wb.skepticalMode}
            onToggleSkepticalMode={() => wb.setSkepticalMode((v) => !v)}
            touches={wb.touches}
            activeTouchIndex={wb.activeTouchIndex}
            onSelectTouch={wb.setActiveTouchIndex}
            allAccountSignals={wb.activeBundle.signals}
            onUpdateTouch={wb.updateTouchField}
            onToggleSignalLink={wb.toggleTouchSignalLink}
            onAcknowledgeFlag={wb.acknowledgeFlag}
            onInspectSignal={wb.inspectSignal}
          />

          <EvidenceInspectorPane
            inspectedSignal={wb.inspectedSignal}
            pulseSignalKey={wb.pulseSignalKey}
            activeTouch={wb.touches[wb.activeTouchIndex]}
            activePersona={wb.activePersona}
          />
        </div>
      )}

      {wb.valuePropModalOpen && (
        <ValuePropModal
          valueProp={wb.valueProp}
          onSave={wb.setValueProp}
          onClose={() => wb.setValuePropModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;

