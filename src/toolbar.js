// toolbar.js
// Styled toolbar with draggable node types

import { DraggableNode } from './draggableNode';
import { StyledToolbar, ToolbarTitle, NodeGrid } from './styles/StyledComponents';

export const PipelineToolbar = () => {
    return (
        <StyledToolbar>
            <ToolbarTitle>Pipeline Nodes</ToolbarTitle>
            <NodeGrid>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='transform' label='Transform' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='merge' label='Merge' />
                <DraggableNode type='split' label='Split' />
                <DraggableNode type='conditional' label='Conditional' />
            </NodeGrid>
        </StyledToolbar>
    );
};
