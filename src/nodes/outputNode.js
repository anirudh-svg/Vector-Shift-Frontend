// outputNode.js
// Output node for sending data out of the pipeline

import BaseNode from '../components/BaseNode';

export const OutputNode = ({ id, data }) => {
  const config = {
    title: 'Output',
    inputs: [
      { id: 'value', position: 50 } // Single input handle at center
    ],
    outputs: [], // No output handles
    fields: [
      {
        name: 'outputName',
        type: 'text',
        label: 'Name',
        defaultValue: id.replace('customOutput-', 'output_'),
        placeholder: 'Enter output name'
      },
      {
        name: 'outputType',
        type: 'select',
        label: 'Type',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'Image', label: 'Image' }
        ]
      }
    ],
    minWidth: 200,
    minHeight: 150,
  };

  return <BaseNode id={id} data={data} config={config} />;
};
