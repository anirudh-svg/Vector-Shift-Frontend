from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import networkx as nx

app = FastAPI()

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request validation
class Pipeline(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: Pipeline):
    """
    Parse and analyze a pipeline to determine:
    - Number of nodes
    - Number of edges
    - Whether the pipeline forms a Directed Acyclic Graph (DAG)
    
    A DAG is a graph with no cycles, which is important for pipeline execution
    to avoid infinite loops.
    """
    try:
        # Calculate basic metrics
        num_nodes = len(pipeline.nodes)
        num_edges = len(pipeline.edges)
        
        # Build a directed graph using NetworkX
        G = nx.DiGraph()
        
        # Add all nodes to the graph
        for node in pipeline.nodes:
            G.add_node(node['id'])
        
        # Add all edges to the graph
        for edge in pipeline.edges:
            # Extract source and target from edge
            source = edge.get('source')
            target = edge.get('target')
            
            if source and target:
                G.add_edge(source, target)
        
        # Check if the graph is a Directed Acyclic Graph (DAG)
        # A DAG has no cycles, which means no circular dependencies
        is_dag = nx.is_directed_acyclic_graph(G)
        
        # Return the analysis results
        return {
            'num_nodes': num_nodes,
            'num_edges': num_edges,
            'is_dag': is_dag
        }
    
    except Exception as e:
        # Handle any errors gracefully
        return {
            'num_nodes': 0,
            'num_edges': 0,
            'is_dag': False,
            'error': str(e)
        }
