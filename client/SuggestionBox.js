class SuggestionBox {
  constructor(container) {
    this.box = document.createElement('div');
    this.box.style.position = 'absolute';
    this.box.style.padding = '10px';
    this.box.style.border = '2px solid #f39c12';
    this.box.style.background = 'white';
    this.box.style.borderRadius = '4px';
    this.box.style.boxShadow = '0px 2px 8px rgba(0,0,0,0.3)';
    this.box.style.zIndex = 1000;
    this.box.style.pointerEvents = 'auto';
    this.box.style.maxWidth = '300px';
    this.box.style.fontFamily = 'Arial, sans-serif';
    this.box.style.fontSize = '14px';
    this.box.style.color = '#333';

    container.appendChild(this.box);
  }

  setPosition(element, canvas) {
    const gfx = canvas.getGraphics(element);
    const bbox = gfx.getBoundingClientRect();

    this.box.style.left = `${bbox.right + 10}px`;
    this.box.style.top = `${bbox.top}px`;
  }

  setContent(suggestions) {
    this.box.innerHTML = '<b>AI Suggestions:</b><br/>' +
      suggestions.map(s => `• ${s.name} (${s.type})`).join('<br/>');
  }

  remove() {
    if (this.box.parentNode) {
      this.box.parentNode.removeChild(this.box);
    }
  }
}

// Export the class
export default SuggestionBox;
