// transformNode.js
// Transform node for text manipulation operations

import BaseNode from '../components/BaseNode';

export const TransformNode = ({ id, data }) => {
  const config = {
    title: 'Transform',
    inputs: [
      { id: 'data', position: 50 } // Single input for data
    ],
    outputs: [
      { id: 'transformed', position: 50 } // Single output for transformed data
    ],
    fields: [
      {
        name: 'operation',
        type: 'select',
        label: 'Operation',
        defaultValue: 'uppercase',
        options: [
          { value: 'uppercase', label: 'Uppercase' },
          { value: 'lowercase', label: 'Lowercase' },
          { value: 'reverse', label: 'Reverse' },
          { value: 'trim', label: 'Trim' }
        ]
      }
    ],
    minWidth: 200,
    minHeight: 130,
  };

  return <BaseNode id={id} data={data} config={config} />;
};
