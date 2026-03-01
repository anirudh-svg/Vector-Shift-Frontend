// submit.js
// Submit button with backend API integration for pipeline validation

import { StyledButton, SubmitContainer } from './styles/StyledComponents';
import { useStore } from './store';

export const SubmitButton = () => {
    const nodes = useStore(state => state.nodes);
    const edges = useStore(state => state.edges);

    const handleSubmit = async () => {
        try {
            // Collect nodes and edges from the store
            const pipeline = {
                nodes: nodes,
                edges: edges
            };

            // Send POST request to backend
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(pipeline)
            });

            // Check if response is ok
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            // Parse the JSON response
            const result = await response.json();

            // Display results in a user-friendly alert
            const message = `
Pipeline Analysis Results
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Number of Nodes: ${result.num_nodes}
Number of Edges: ${result.num_edges}
Is Valid DAG: ${result.is_dag ? 'Yes' : 'No (contains cycles)'}

${result.is_dag 
    ? 'Your pipeline is valid and can be executed.' 
    : 'Warning: Your pipeline contains cycles and may cause infinite loops.'}
            `.trim();

            alert(message);

        } catch (error) {
            // Handle errors gracefully
            const errorMessage = `
Error Submitting Pipeline
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${error.message}

Please ensure:
- The backend server is running (uvicorn main:app --reload)
- The server is accessible at http://localhost:8000
- Your pipeline has been created on the canvas
            `.trim();

            alert(errorMessage);
            console.error('Pipeline submission error:', error);
        }
    };

    return (
        <SubmitContainer>
            <StyledButton type="button" onClick={handleSubmit}>
                Submit Pipeline
            </StyledButton>
        </SubmitContainer>
    );
};
