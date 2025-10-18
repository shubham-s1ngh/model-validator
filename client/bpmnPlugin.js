import selectionHighlighterModule, { __init__ as ___init__ } from './SelectionHighlighter';
import queryPanelModule, { __init__ as ____init__ } from './QueryPanel';

const pluginModules = {
  __init__: [
    ...___init__,
    ...____init__
  ],
  ...selectionHighlighterModule,
  ...queryPanelModule
};

export default pluginModules;
