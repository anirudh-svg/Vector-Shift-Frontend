// BaseNode.js
// Reusable base component for all node types
// Eliminates code duplication and provides consistent styling

import { useState, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';
import {
  StyledNodeContainer,
  NodeHeader,
  NodeBody,
  FieldContainer,
  FieldLabel,
  StyledInput,
  StyledSelect,
  StyledTextarea,
} from '../styles/StyledComponents';

/**
 * BaseNode - A flexible, reusable node component
 * 
 * @param {string} id - Unique node identifier
 * @param {object} data - Node data from ReactFlow
 * @param {object} config - Node configuration
 * @param {string} config.title - Display title for the node
 * @param {Array} config.inputs - Input handle configurations [{id, position}]
 * @param {Array} config.outputs - Output handle configurations [{id, position}]
 * @param {Array} config.fields - Field configurations [{name, type, label, options, defaultValue}]
 * @param {number} config.minWidth - Minimum width in pixels
 * @param {number} config.minHeight - Minimum height in pixels
 * @param {boolean} config.dynamicSize - Enable dynamic resizing
 */
const BaseNode = ({ id, data, config }) => {
  // Initialize field values from data or use defaults from config
  const initializeFields = () => {
    const initialValues = {};
    config.fields?.forEach(field => {
      initialValues[field.name] = data[field.name] ?? field.defaultValue ?? '';
    });
    return initialValues;
  };

  const [fieldValues, setFieldValues] = useState(initializeFields());
  const updateNodeField = useStore(state => state.updateNodeField);

  // Sync field values when data changes externally
  useEffect(() => {
    const newValues = initializeFields();
    setFieldValues(newValues);
  }, [data]);

  // Handle field value changes and sync with store
  const handleFieldChange = (fieldName, value) => {
    setFieldValues(prev => ({ ...prev, [fieldName]: value }));
    updateNodeField(id, fieldName, value);
  };

  // Render appropriate input field based on type
  const renderField = (field) => {
    const value = fieldValues[field.name] || '';

    switch (field.type) {
      case 'select':
        return (
          <FieldContainer key={field.name}>
            <FieldLabel>{field.label}:</FieldLabel>
            <StyledSelect
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
            >
              {field.options?.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </StyledSelect>
          </FieldContainer>
        );

      case 'textarea':
        return (
          <FieldContainer key={field.name}>
            <FieldLabel>{field.label}:</FieldLabel>
            <StyledTextarea
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder || ''}
            />
          </FieldContainer>
        );

      case 'text':
      default:
        return (
          <FieldContainer key={field.name}>
            <FieldLabel>{field.label}:</FieldLabel>
            <StyledInput
              type="text"
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder || ''}
            />
          </FieldContainer>
        );
    }
  };

  return (
    <StyledNodeContainer
      minWidth={config.minWidth}
      minHeight={config.minHeight}
      width={config.width}
      height={config.height}
    >
      {/* Render input handles on the left */}
      {config.inputs?.map(input => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{
            top: `${input.position}%`,
            background: '#0066cc',
            width: '12px',
            height: '12px',
            border: '2px solid white',
          }}
        />
      ))}

      {/* Node header with title */}
      <NodeHeader>{config.title}</NodeHeader>

      {/* Node body with custom fields */}
      {config.fields && config.fields.length > 0 && (
        <NodeBody>
          {config.fields.map(field => renderField(field))}
        </NodeBody>
      )}

      {/* Render output handles on the right */}
      {config.outputs?.map(output => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{
            top: `${output.position}%`,
            background: '#0066cc',
            width: '12px',
            height: '12px',
            border: '2px solid white',
          }}
        />
      ))}
    </StyledNodeContainer>
  );
};

export default BaseNode;
