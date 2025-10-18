class QueryPanel {
  constructor(eventBus, canvas) {
    this._eventBus = eventBus;
    this._canvas = canvas;
    this._container = this._canvas.getContainer();

    this._createPanel();
  }

  _createPanel() {
    // Create panel container
    this._panel = document.createElement('div');
    this._panel.className = 'ai-query-panel';
    this._panel.style.display = 'none'; // initially hidden
    this._panel.style.position = 'absolute';
    this._panel.style.bottom = '0';
    this._panel.style.left = '0';
    this._panel.style.right = '0';
    this._panel.style.height = '180px';
    this._panel.style.backgroundColor = '#fff';
    this._panel.style.borderTop = '2px solid #f39c12';
    this._panel.style.padding = '10px';
    this._panel.style.zIndex = '1000';
    this._panel.style.flexDirection = 'column';
    this._panel.style.display = 'flex';

    // Inner HTML structure
    this._panel.innerHTML = `
      <div class="ai-query-header" style="display:flex;justify-content:space-between;font-weight:bold">
        <span>AI Design Assistant</span>
        <button id="hide-panel">×</button>
      </div>
      <div id="ai-response" style="flex-grow:1; overflow-y:auto; margin-top:8px; border:1px solid #ddd; padding: 5px;"></div>
      <div class="ai-input" style="display:flex; margin-top:10px">
        <input id="ai-query" type="text" placeholder="Ask about BPMN or workflow design..." style="flex-grow:1; padding:5px;" />
        <button id="ai-send" style="margin-left:6px; padding:5px;">Ask</button>
      </div>
    `;

    this._container.appendChild(this._panel);

    // Grab references to elements inside panel using querySelector
    this._hideBtn = this._panel.querySelector('#hide-panel');
    this._sendBtn = this._panel.querySelector('#ai-send');
    this._queryInput = this._panel.querySelector('#ai-query');
    this._responseBox = this._panel.querySelector('#ai-response');

    // Hook event handlers
    this._hideBtn.onclick = () => this._panel.style.display = 'none';

    this._sendBtn.onclick = async () => {
      const query = this._queryInput.value.trim();
      if (!query) return;

      this._responseBox.innerHTML = '<em>Thinking...</em>';

      try {
        const response = await fetch('http://localhost:8080/api/ai/query', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({ query: query })
        });
        const data = await response.json();
        this._responseBox.innerHTML = `<p>${data.answer || 'No response'}</p>`;
      } catch (err) {
        this._responseBox.innerHTML = `<p style="color:red">Error: ${err.message}</p>`;
      }
    };
  }

  toggle() {
    this._panel.style.display = this._panel.style.display === 'none' ? 'flex' : 'none';
    if (this._panel.style.display !== 'none') {
      this._queryInput.focus();
    }
  }
}

QueryPanel.$inject = ['eventBus', 'canvas'];
export const __init__ = ['queryPanel'];
export const queryPanel = ['type', QueryPanel];
