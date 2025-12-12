# TechCommerce Microservices — Final Project

This project extends my midterm assignment by adding:
- Kubernetes tunneling using `kubectl port-forward`
- Logging and debugging using `kubectl logs`
- Updated Infrastructure-as-Code (IaC)
- Updated GitHub repository and README

---
## Tunneling Into the Kubernetes Cluster

To access my microservices running inside the Minikube Kubernetes cluster, I used `kubectl port-forward` to create a secure local tunnel. This allows me to interact with the services from my laptop without exposing them publicly.

I forwarded port 3000 from the `frontend` Deployment to my local machine:

```bash
kubectl port-forward -n techcommerce deployment/frontend 3000:3000
Once the tunnel was active, I confirmed that the service was reachable by navigating to:

http://localhost:3000

The frontend application loaded successfully, which verified that both the Deployment and the port-forward tunnel were working correctly. This same tunneling method can be used for the Product API and Order API if needed (e.g., forwarding port 5000 for backend services).

## Logging in the Kubernetes Cluster

Each microservice in my TechCommerce application outputs logs that show the internal behavior of the container. Kubernetes makes it easy to access these logs using the `kubectl logs` command.

To view the logs for any pod, I can run:

```bash
kubectl logs -n techcommerce <pod-name>
For example, to see the logs for the Order API pod:

```bash
kubectl logs -n techcommerce deployment/order-api

