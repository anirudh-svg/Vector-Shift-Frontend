// inputNode.js
// Input node for receiving data into the pipeline

import BaseNode from '../components/BaseNode';

export const InputNode = ({ id, data }) => {
  const config = {
    title: 'Input',
    inputs: [], // No input handles
    outputs: [
      { id: 'value', position: 50 } // Single output handle at center
    ],
    fields: [
      {
        name: 'inputName',
        type: 'text',
        label: 'Name',
        defaultValue: id.replace('customInput-', 'input_'),
        placeholder: 'Enter input name'
      },
      {
        name: 'inputType',
        type: 'select',
        label: 'Type',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'File' }
        ]
      }
    ],
    minWidth: 200,
    minHeight: 150,
  };

  return <BaseNode id={id} data={data} config={config} />;
};
