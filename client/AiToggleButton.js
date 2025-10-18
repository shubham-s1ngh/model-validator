import React, { useState } from 'react';
import { Fill } from 'camunda-modeler-plugin-helpers/components';

export default function AiToggleButton({ eventBus }) {
  const [active, setActive] = useState(false);

  const togglePanel = () => {
    setActive(!active);
    eventBus.fire('ai-query-panel.toggle');
  };

  return (
    <Fill slot="status-bar__app" group="1_ai_toggle">
      <button
        className={`btn ${active ? 'btn--active' : ''}`}
        onClick={togglePanel}
        title="Toggle AI Panel"
      >
        AI
      </button>
    </Fill>
  );
}
