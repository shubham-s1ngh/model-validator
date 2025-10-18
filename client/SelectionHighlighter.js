// SelectionHighlighter.js - orchestrates components
import SuggestionBox from './SuggestionBox';
import AiSuggestionService from './AiSuggestionService';

class SelectionHighlighter {
  constructor(eventBus, canvas, elementRegistry, modeling) {
    this._eventBus = eventBus;
    this._canvas = canvas;
    this._elementRegistry = elementRegistry;
    this._modeling = modeling;

    // Composition: instantiate services
    this._suggestionBox = null;
    this._aiSuggestionService = new AiSuggestionService();

    this._eventBus.on('selection.changed', this._onSelectionChanged.bind(this));
  }

  _onSelectionChanged(event) {
    if (this._suggestionBox) {
      this._suggestionBox.remove();
      this._suggestionBox = null;
    }

    const oldSelection = event.oldSelection || [];
    oldSelection.forEach(el => this._canvas.removeMarker(el.id, 'highlight-shape'));

    const newSelection = event.newSelection || [];
    if (newSelection.length === 0) return;

    const element = newSelection[0];
    this._canvas.addMarker(element.id, 'highlight-shape');

    const container = this._canvas.getContainer();
    this._suggestionBox = new SuggestionBox(container);

    const suggestions = this._aiSuggestionService.getSuggestions(element);
    this._suggestionBox.setContent(suggestions);
    this._suggestionBox.setPosition(element, this._canvas);
  }
}

SelectionHighlighter.$inject = ['eventBus', 'canvas', 'elementRegistry', 'modeling'];

export const __init__ = ['selectionHighlighter'];
export const selectionHighlighter = ['type', SelectionHighlighter];