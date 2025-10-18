class AiSuggestionService {
  getSuggestions(element) {
    if (element.type === 'bpmn:ServiceTask' && element.businessObject.name?.toLowerCase().includes('call to entity')) {
      return [
        { type: 'bpmn:IntermediateThrowEvent', name: 'Message Throw Event' },
        { type: 'bpmn:SubProcess', name: 'Notification Subprocess' }
      ];
    }
    return [];
  }
}
export default AiSuggestionService;