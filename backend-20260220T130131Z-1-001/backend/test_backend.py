"""
Integration tests for the FastAPI backend
Tests the /pipelines/parse endpoint with various scenarios
"""

import requests
import json

BASE_URL = "http://localhost:8000"

def test_root_endpoint():
    """Test the root endpoint"""
    print("\n Test 1: Root Endpoint")
    try:
        response = requests.get(f"{BASE_URL}/")
        assert response.status_code == 200
        assert response.json() == {'Ping': 'Pong'}
        print(" Root endpoint works!")
        return True
    except Exception as e:
        print(f" Root endpoint failed: {e}")
        return False

def test_empty_pipeline():
    """Test with empty pipeline"""
    print("\n Test 2: Empty Pipeline")
    try:
        pipeline = {
            "nodes": [],
            "edges": []
        }
        response = requests.post(f"{BASE_URL}/pipelines/parse", json=pipeline)
        result = response.json()
        
        assert result['num_nodes'] == 0
        assert result['num_edges'] == 0
        assert result['is_dag'] == True  # Empty graph is a DAG
        
        print(f" Empty pipeline: {result}")
        return True
    except Exception as e:
        print(f" Empty pipeline test failed: {e}")
        return False

def test_simple_linear_pipeline():
    """Test a simple linear pipeline (no cycles)"""
    print("\n Test 3: Simple Linear Pipeline (A → B → C)")
    try:
        pipeline = {
            "nodes": [
                {"id": "node-1", "type": "input"},
                {"id": "node-2", "type": "text"},
                {"id": "node-3", "type": "output"}
            ],
            "edges": [
                {"source": "node-1", "target": "node-2"},
                {"source": "node-2", "target": "node-3"}
            ]
        }
        response = requests.post(f"{BASE_URL}/pipelines/parse", json=pipeline)
        result = response.json()
        
        assert result['num_nodes'] == 3
        assert result['num_edges'] == 2
        assert result['is_dag'] == True  # Linear pipeline is a DAG
        
        print(f" Linear pipeline: {result}")
        return True
    except Exception as e:
        print(f" Linear pipeline test failed: {e}")
        return False

def test_pipeline_with_cycle():
    """Test a pipeline with a cycle (A → B → C → A)"""
    print("\n Test 4: Pipeline with Cycle (A → B → C → A)")
    try:
        pipeline = {
            "nodes": [
                {"id": "node-1", "type": "input"},
                {"id": "node-2", "type": "text"},
                {"id": "node-3", "type": "output"}
            ],
            "edges": [
                {"source": "node-1", "target": "node-2"},
                {"source": "node-2", "target": "node-3"},
                {"source": "node-3", "target": "node-1"}  # Creates a cycle!
            ]
        }
        response = requests.post(f"{BASE_URL}/pipelines/parse", json=pipeline)
        result = response.json()
        
        assert result['num_nodes'] == 3
        assert result['num_edges'] == 3
        assert result['is_dag'] == False  # Cycle means NOT a DAG
        
        print(f" Cycle detected correctly: {result}")
        return True
    except Exception as e:
        print(f" Cycle detection test failed: {e}")
        return False

def test_complex_pipeline():
    """Test a complex pipeline with multiple branches"""
    print("\n Test 5: Complex Pipeline (Multiple Branches)")
    try:
        pipeline = {
            "nodes": [
                {"id": "input-1", "type": "input"},
                {"id": "transform-1", "type": "transform"},
                {"id": "filter-1", "type": "filter"},
                {"id": "merge-1", "type": "merge"},
                {"id": "output-1", "type": "output"}
            ],
            "edges": [
                {"source": "input-1", "target": "transform-1"},
                {"source": "input-1", "target": "filter-1"},
                {"source": "transform-1", "target": "merge-1"},
                {"source": "filter-1", "target": "merge-1"},
                {"source": "merge-1", "target": "output-1"}
            ]
        }
        response = requests.post(f"{BASE_URL}/pipelines/parse", json=pipeline)
        result = response.json()
        
        assert result['num_nodes'] == 5
        assert result['num_edges'] == 5
        assert result['is_dag'] == True  # No cycles
        
        print(f" Complex pipeline: {result}")
        return True
    except Exception as e:
        print(f" Complex pipeline test failed: {e}")
        return False

def test_single_node():
    """Test with a single node (no edges)"""
    print("\n Test 6: Single Node (No Edges)")
    try:
        pipeline = {
            "nodes": [{"id": "node-1", "type": "input"}],
            "edges": []
        }
        response = requests.post(f"{BASE_URL}/pipelines/parse", json=pipeline)
        result = response.json()
        
        assert result['num_nodes'] == 1
        assert result['num_edges'] == 0
        assert result['is_dag'] == True  # Single node is a DAG
        
        print(f" Single node: {result}")
        return True
    except Exception as e:
        print(f" Single node test failed: {e}")
        return False

def run_all_tests():
    """Run all backend tests"""
    print("=" * 60)
    print(" BACKEND INTEGRATION TESTS")
    print("=" * 60)
    print("\n  Make sure the backend is running:")
    print("   cd backend-20260220T130131Z-1-001/backend")
    print("   python -m uvicorn main:app --reload")
    print("\nStarting tests in 3 seconds...")
    
    import time
    time.sleep(3)
    
    tests = [
        test_root_endpoint,
        test_empty_pipeline,
        test_simple_linear_pipeline,
        test_pipeline_with_cycle,
        test_complex_pipeline,
        test_single_node
    ]
    
    results = []
    for test in tests:
        try:
            result = test()
            results.append(result)
        except Exception as e:
            print(f"❌ Test crashed: {e}")
            results.append(False)
    
    print("\n" + "=" * 60)
    print(" TEST RESULTS")
    print("=" * 60)
    passed = sum(results)
    total = len(results)
    print(f"\n Passed: {passed}/{total}")
    print(f" Failed: {total - passed}/{total}")
    
    if passed == total:
        print("\n ALL TESTS PASSED! Backend is working perfectly!")
    else:
        print("\n Some tests failed. Check the output above.")
    
    return passed == total

if __name__ == "__main__":
    run_all_tests()
