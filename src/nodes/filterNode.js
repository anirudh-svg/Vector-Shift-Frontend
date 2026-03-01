// filterNode.js
// Filter node for data filtering operations

import BaseNode from '../components/BaseNode';

export const FilterNode = ({ id, data }) => {
  const config = {
    title: 'Filter',
    inputs: [
      { id: 'data', position: 50 } // Single input for data
    ],
    outputs: [
      { id: 'filtered', position: 50 } // Single output for filtered data
    ],
    fields: [
      {
        name: 'condition',
        type: 'text',
        label: 'Condition',
        defaultValue: '',
        placeholder: 'e.g., length > 5'
      },
      {
        name: 'pattern',
        type: 'text',
        label: 'Pattern',
        defaultValue: '',
        placeholder: 'e.g., ^[A-Z]'
      }
    ],
    minWidth: 200,
    minHeight: 170,
  };

  return <BaseNode id={id} data={data} config={config} />;
};
