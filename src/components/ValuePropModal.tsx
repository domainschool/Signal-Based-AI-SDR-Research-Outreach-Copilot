import { useState } from 'react';
import { X } from 'lucide-react';
import type { ValuePropConfig } from '../types/domain';

interface ValuePropModalProps {
  valueProp: ValuePropConfig;
  onSave: (next: ValuePropConfig) => void;
  onClose: () => void;
}

export function ValuePropModal({ valueProp, onSave, onClose }: ValuePropModalProps) {
  const [productName, setProductName] = useState(valueProp.productName);
  const [corePitch, setCorePitch] = useState(valueProp.corePitch);
  const [avoidRaw, setAvoidRaw] = useState(valueProp.negativeSignalsToAvoid.join(', '));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      productName: productName.trim() || valueProp.productName,
      corePitch: corePitch.trim() || valueProp.corePitch,
      negativeSignalsToAvoid: avoidRaw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Value Proposition Configuration">
      <form className="modal-card" onSubmit={handleSubmit}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 className="heading-account" style={{ fontSize: 22 }}>
            Value Proposition Config
          </h2>
          <button type="button" className="btn btn-icon" onClick={onClose} aria-label="Close modal">
            <X size={15} />
          </button>
        </div>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <span className="section-label">Product Name</span>
          <input
            type="text"
            className="touch-input-subject"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <span className="section-label">Core Pitch</span>
          <textarea
            className="touch-textarea"
            style={{ minHeight: 88 }}
            value={corePitch}
            onChange={(e) => setCorePitch(e.target.value)}
          />
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <span className="section-label">Negative-Signal Terms to Avoid (comma-separated)</span>
          <input
            type="text"
            className="touch-input-subject"
            value={avoidRaw}
            onChange={(e) => setAvoidRaw(e.target.value)}
          />
        </label>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 4 }}>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Apply &amp; Regenerate
          </button>
        </div>
      </form>
    </div>
  );
}

