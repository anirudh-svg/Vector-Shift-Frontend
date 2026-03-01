// mergeNode.js
// Merge node for combining two data inputs

import BaseNode from '../components/BaseNode';

export const MergeNode = ({ id, data }) => {
  const config = {
    title: 'Merge',
    inputs: [
      { id: 'input1', position: 33 },  // First input at 33%
      { id: 'input2', position: 67 }   // Second input at 67%
    ],
    outputs: [
      { id: 'merged', position: 50 } // Single merged output at center
    ],
    fields: [
      {
        name: 'separator',
        type: 'text',
        label: 'Separator',
        defaultValue: ', ',
        placeholder: 'e.g., , or space'
      }
    ],
    minWidth: 200,
    minHeight: 130,
  };

  return <BaseNode id={id} data={data} config={config} />;
};
