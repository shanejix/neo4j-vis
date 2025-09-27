import React, { useEffect, useRef, useState } from "react";
import CytoscapeComponent from "react-cytoscapejs";
import "./App.css";
import { GraphData, NodeData, EdgeData } from "./types";
import { mockGraphData } from "./mockData";

function App() {
  const cyRef = useRef<cytoscape.Core | null>(null);
  const [graphData, setGraphData] = useState<GraphData>(mockGraphData);
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);

  useEffect(() => {
    // Initialize Cytoscape graph and add event listeners
    if (cyRef.current) {
      const cy = cyRef.current;
      cy.layout({ name: "cose", animate: true, fit: true }).run();

      cy.on("tap", "node", (event: cytoscape.EventObject) => {
        const node = event.target;
        setSelectedNode(node.data() as NodeData);
      });

      cy.on("tap", (event: cytoscape.EventObject) => {
        if (event.target === cy) {
          setSelectedNode(null);
        }
      });

      // Clean up event listeners
      return () => {
        cy.off("tap", "node");
        cy.off("tap");
      };
    }
  }, [graphData]);

  // Define stylesheet for different node and edge styles
  const stylesheet = [
    {
      selector: "node",
      style: {
        "background-color": (ele: any) => {
          switch (ele.data("type")) {
            case "Model":
              return "#007BFF";
            case "Technology":
              return "#6f42c1";
            case "Company":
              return "#dc3545";
            case "Institution":
              return "#28a745";
            default:
              return "#ccc";
          }
        },
        label: "data(label)", // Ensure label is set from the 'label' field
        "text-valign": "center",
        "font-size": "12px",
      },
    },
    {
      selector: "edge",
      style: {
        "curve-style": "bezier",
        "target-arrow-shape": "triangle",
        "line-color": "#ccc",
        label: "data(properties.weight)", // Ensure weight is displayed from properties.weight
        "text-background-color": "#fff",
        "text-background-opacity": 0.7,
      },
    },
  ];

  const elements = CytoscapeComponent.normalizeElements([
    ...graphData.nodes.map((node) => ({ data: node })),
    ...graphData.edges.map((edge) => ({ data: edge })),
  ]);

  if (elements.length === 0) {
    return <div>Loading...</div>; // Fallback for empty elements
  }

  return (
    <div className="app-container">
      <div
        className="graph-container"
        style={{ width: "80%", height: "600px", display: "inline-block" }}
      >
        <CytoscapeComponent
          elements={elements}
          style={{ width: "100%", height: "100%" }}
          stylesheet={stylesheet}
          layout={{ name: "cose", animate: true, fit: true }}
          cy={(cy: cytoscape.Core) => {
            cyRef.current = cy;
          }}
        />
      </div>
      <div className={`side-pane ${selectedNode ? "open" : ""}`}>
        {selectedNode && (
          <div>
            <h3>{selectedNode.label}</h3>
            <p>Description: {selectedNode.properties.desc}</p>
            {selectedNode.properties.created && (
              <p>Created: {selectedNode.properties.created}</p>
            )}
            {selectedNode.properties.metrics?.accuracy && (
              <p>Accuracy: {selectedNode.properties.metrics.accuracy}</p>
            )}
            {selectedNode.properties.metrics?.size && (
              <p>Size: {selectedNode.properties.metrics.size}M</p>
            )}
            {selectedNode.properties.metrics?.latency && (
              <p>Latency: {selectedNode.properties.metrics.latency}s</p>
            )}
            {selectedNode.properties.metrics?.throughput && (
              <p>
                Throughput: {selectedNode.properties.metrics.throughput} req/s
              </p>
            )}
            {selectedNode.properties.version && (
              <p>Version: {selectedNode.properties.version}</p>
            )}
            {selectedNode.properties.contributors && (
              <p>
                Contributors: {selectedNode.properties.contributors.join(", ")}
              </p>
            )}
            {selectedNode.properties.subfields && (
              <p>Subfields: {selectedNode.properties.subfields.join(", ")}</p>
            )}
            {selectedNode.properties.location && (
              <p>Location: {selectedNode.properties.location}</p>
            )}
            {selectedNode.properties.employees && (
              <p>Employees: {selectedNode.properties.employees}</p>
            )}
            {selectedNode.properties.funding && (
              <p>Funding: ${selectedNode.properties.funding}</p>
            )}
            {selectedNode.properties.publications && (
              <p>
                Publications:{" "}
                {selectedNode.properties.publications
                  .map((pub) => `${pub.title} (${pub.year})`)
                  .join(", ")}
              </p>
            )}
            {selectedNode.properties.dependencies && (
              <p>
                Dependencies: {selectedNode.properties.dependencies.join(", ")}
              </p>
            )}
            {selectedNode.properties.status && (
              <p>Status: {selectedNode.properties.status}</p>
            )}
            <button onClick={() => setSelectedNode(null)}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
