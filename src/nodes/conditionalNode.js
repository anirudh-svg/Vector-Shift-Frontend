// conditionalNode.js
// Conditional node for branching logic

import BaseNode from '../components/BaseNode';

export const ConditionalNode = ({ id, data }) => {
  const config = {
    title: 'Conditional',
    inputs: [
      { id: 'condition', position: 50 } // Single input for condition
    ],
    outputs: [
      { id: 'true_path', position: 33 },   // True path output at 33%
      { id: 'false_path', position: 67 }   // False path output at 67%
    ],
    fields: [
      {
        name: 'operator',
        type: 'select',
        label: 'Operator',
        defaultValue: 'equals',
        options: [
          { value: 'equals', label: 'Equals' },
          { value: 'contains', label: 'Contains' },
          { value: 'greater_than', label: 'Greater Than' }
        ]
      }
    ],
    minWidth: 200,
    minHeight: 130,
  };

  return <BaseNode id={id} data={data} config={config} />;
};
