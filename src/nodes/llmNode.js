// llmNode.js
// LLM node for language model processing

import BaseNode from '../components/BaseNode';

export const LLMNode = ({ id, data }) => {
  const config = {
    title: 'LLM',
    inputs: [
      { id: 'system', position: 33 },  // System prompt input at 33%
      { id: 'prompt', position: 67 }   // User prompt input at 67%
    ],
    outputs: [
      { id: 'response', position: 50 } // Response output at center
    ],
    fields: [], // No custom fields - LLM is a processing node
    minWidth: 200,
    minHeight: 100,
  };

  return <BaseNode id={id} data={data} config={config} />;
};
