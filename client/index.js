/**
 * Copyright Camunda Services GmbH and/or licensed to Camunda Services GmbH
 * under one or more contributor license agreements. See the NOTICE file
 * distributed with this work for additional information regarding copyright
 * ownership.
 *
 * Camunda licenses this file to you under the MIT; you may not use this file
 * except in compliance with the MIT License.
 */
// import { registerBpmnJSPlugin } from 'camunda-modeler-plugin-helpers';
// import SelectionHighlighter from './SelectionHighlighter';

//-------------------18-10

// import { registerBpmnJSPlugin } from 'camunda-modeler-plugin-helpers';
// import AiToggleButton from './AiToggleButton';

// const selectionHighlighterModule = require('./SelectionHighlighter');
// //const queryToggleModule = require('./QueryToggle');
// const queryPanelModule = require('./QueryPanel');

// const aiToggleModule = {
//   __init__: ['aiToggleButton'],
//   aiToggleButton: ['type', AiToggleButton]
// };

// const pluginModules = mergePluginModules(
//   selectionHighlighterModule,
// //aiToggleModule,
//   queryPanelModule
// );


// export {
//   AiToggleButton
// };

// registerBpmnJSPlugin(pluginModules);

// function mergePluginModules(...modules) {
//   const merged = {
//     __init__: [],
//   };

//   for (const mod of modules) {
//     // Merge __init__ arrays without duplicates
//     if (mod.__init__) {
//       for (const initName of mod.__init__) {
//         if (!merged.__init__.includes(initName)) {
//           merged.__init__.push(initName);
//         }
//       }
//     }

//     // Merge other properties (plugin services)
//     for (const key of Object.keys(mod)) {
//       if (key !== '__init__') {
//         // Warning if overwritten
//         if (merged[key] && merged[key] !== mod[key]) {
//           console.warn(`Overwriting plugin module key "${key}"`);
//         }
//         merged[key] = mod[key];
//       }
//     }
//   }
//   return merged;
// }

const { registerBpmnJSPlugin } = require('camunda-modeler-plugin-helpers');
const SelectionHighlighter = require('./SelectionHighlighter');

registerBpmnJSPlugin(SelectionHighlighter);