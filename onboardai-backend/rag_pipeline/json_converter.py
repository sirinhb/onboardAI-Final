import json
import os

# Specify the full output folder
output_folder = "./rag_pipeline/test_output"
os.makedirs(output_folder, exist_ok=True)  # Create folder if it doesn't exist

# Full file path
output_file = os.path.join(output_folder, "onboarding_summary.md")

# Sample JSON string
json_data = '''
{
    "summary": "**New Hire Onboarding Documentation and Training Materials**\\r\\n\\r\\n**Overview of Helios Platform**\\r\\n\\r\\nThe Helios platform is a comprehensive AI-powered platform for optimizing supply chain operations. It consists of various components, including:\\r\\n\\r\\n*   Data encryption and access controls\\r\\n*   Predictive models for supply chain operations\\r\\n*   Real-time dashboards for monitoring and insights\\r\\n*   Integration with AWS EKS for cloud deployment\\r\\n\\r\\n**Key Features and Technical Details**\\r\\n\\r\\n*   **Data Encryption and Access Controls**\\r\\n    *   Data encrypted at rest using AES-256\\r\\n    *   Data encrypted in transit using TLS 1.3\\r\\n    *   IAM-based access controls for microservices\\r\\n*   **Predictive Models and Integration**\\r\\n    *   Predictive models integrated into supply chain operations\\r\\n    *   Models retrained and updated regularly\\r\\n    *   Optimization parameters fully controllable by PROJECT_LEAD\\r\\n*   **Cloud Infrastructure and Deployment**\\r\\n    *   Helios platform deployed on AWS EKS\\r\\n    *   Real-time monitoring and insights with AWS CloudWatch, Prometheus, and Grafana dashboards\\r\\n    *   Continuous monitoring with automated compliance audits (GDPR and SOC2)\\r\\n\\r\\n**Security & Compliance**\\r\\n\\r\\n*   Data encryption and access controls ensure secure data storage and transmission\\r\\n*   IAM-based access controls and automated compliance audits ensure GDPR and SOC2 compliance\\r\\n*   Continuous monitoring with AWS CloudWatch, Prometheus, and Grafana dashboards ensures real-time visibility and alerting\\r\\n\\r\\n**Project Costs and Deliverables**\\r\\n\\r\\n*   Total estimated cost: $3.27M\\r\\n*   Personnel: $2.1M\\r\\n*   Cloud Infrastructure: $650K\\r\\n*   Software Licenses: $120K\\r\\n*   IoT Devices & Sensors: $250K\\r\\n*   Contingency: $150K\\r\\n*   Deliverables:\\r\\n    *   Fully deployed Helios platform on AWS EKS\\r\\n    *   Role-based dashboards with real-time insights\\r\\n    *   Predictive models integrated into supply chain operations"
}
'''

# Load JSON
data = json.loads(json_data)

# Extract and format summary
summary = data.get("summary", "")
markdown_text = summary.replace("\\r\\n", "\n")

# Write to file in the specified folder
with open(output_file, "w", encoding="utf-8") as f:
    f.write(markdown_text)

print(f"Markdown file created: {output_file}")
