// splitNode.js
// Split node for dividing data into two parts

import BaseNode from '../components/BaseNode';

export const SplitNode = ({ id, data }) => {
  const config = {
    title: 'Split',
    inputs: [
      { id: 'data', position: 50 } // Single input for data
    ],
    outputs: [
      { id: 'part1', position: 33 },  // First part output at 33%
      { id: 'part2', position: 67 }   // Second part output at 67%
    ],
    fields: [
      {
        name: 'delimiter',
        type: 'text',
        label: 'Delimiter',
        defaultValue: ',',
        placeholder: 'e.g., , or |'
      }
    ],
    minWidth: 200,
    minHeight: 130,
  };

  return <BaseNode id={id} data={data} config={config} />;
};
