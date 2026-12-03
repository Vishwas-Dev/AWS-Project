# AWS EC2 – Load Balancing & Auto Scaling with Node.js

## Project Overview

This project demonstrates how to deploy and manage a Node.js application on AWS EC2 using an Application Load Balancer (ALB), Target Groups, and Auto Scaling Groups (ASG).

The main objective is to automate server provisioning, distribute incoming HTTP requests across multiple EC2 instances, monitor application health, and scale infrastructure using AWS Auto Scaling.

This project covers EC2 deployment, Bash automation, network security, load balancing, automatic instance provisioning, and API load testing.

## Architecture

```text
                  Client / Browser
                         |
                         |
                Application Load
                    Balancer
                         |
                    Target Group
                         |
              +----------+----------+
              |          |          |
              v          v          v
            EC2 1      EC2 2      EC2 3
              |          |          |
              v          v          v
            Ubuntu     Ubuntu     Ubuntu
              |          |          |
              v          v          v
            Node.js    Node.js    Node.js
              |          |          |
              v          v          v
             PM2        PM2        PM2

                Auto Scaling Group
                manages EC2 instances
```

## AWS Services & Technologies Used

- Amazon EC2
- Ubuntu
- Bash Scripting
- EC2 User Data
- Node.js & npm
- Git & GitHub
- PM2
- Security Groups
- Application Load Balancer (ALB)
- Target Groups
- Auto Scaling Groups (ASG)
- Postman API Load Testing

## Implementation Steps

### 1. Amazon EC2 – Instance Setup

Created Ubuntu EC2 instances to host Node.js applications.

- Launched EC2 instances.
- Connected to instances using SSH.
- Configured Ubuntu environments.
- Installed and configured Node.js.
- Deployed the Node.js application.

**Concepts learned:**
- EC2 instance creation and configuration.
- SSH key-based authentication using PEM files.
- Linux commands and Ubuntu fundamentals.
- Public and private IP addresses.
- Instance types and Availability Zones.

### 2. EC2 User Data – Automated Deployment

Created a Bash script and configured it in EC2 User Data to automate the initial server setup and application deployment.

**GitHub Repository – Automation Script:**

[aws-ec2-script-for-launching-instances](https://github.com/Vishwas-Dev/aws-ec2-script-for-launching-instances)

**Tasks automated:**

1. Update Ubuntu package lists.
2. Install Git.
3. Install Node.js.
4. Install npm.
5. Install PM2 globally.
6. Clone the application repository from GitHub.
7. Install project dependencies using npm.
8. Start the Node.js application using PM2.
9. Save the PM2 process list.

**Concepts learned:**
- Bash scripting.
- EC2 User Data.
- Cloud-init.
- Automated server provisioning.
- Linux package management using APT.
- Git repository cloning.
- npm dependency installation.
- PM2 process management.
- User Data execution logs and debugging.

### 3. Security Groups – Network Security

Configured Security Groups to control inbound and outbound network traffic.

**Load Balancer Security Group**
- Allows incoming HTTP traffic.
- Controls public access to the Load Balancer.

**EC2 Security Group**
- Allows application traffic from the Load Balancer.
- Controls SSH access.
- Controls application port access.

**Concepts learned:**
- Inbound and outbound rules.
- TCP protocols and ports.
- IPv4 and IPv6 rules.
- Public and private network access.
- Security Group communication between AWS resources.

### 4. Application Load Balancer (ALB)

Created an Application Load Balancer to receive incoming HTTP requests and distribute traffic across EC2 instances.

**Tasks performed:**
- Created an Application Load Balancer.
- Configured listeners.
- Created and configured Target Groups.
- Registered EC2 instances.
- Configured health checks.
- Verified application accessibility through the Load Balancer DNS.

**Concepts learned:**
- Layer 7 load balancing.
- Application Load Balancer.
- Listeners and listener rules.
- Target Groups.
- Traffic distribution.
- Availability Zones.
- Load balancing across multiple EC2 instances.

### 5. Target Groups & Health Checks

Created a Target Group and registered EC2 instances to manage application traffic.

**Responsibilities:**
- Maintain registered EC2 targets.
- Monitor target health.
- Check application availability using health-check requests.
- Forward traffic to healthy targets.

Example health-check endpoint:

```http
GET /ping
```

If an instance responds with the configured successful HTTP status code, it can be marked Healthy.

If an instance becomes unhealthy, the Load Balancer stops routing normal traffic to that target until it becomes healthy again.

**Concepts learned:**
- Target registration.
- Health-check protocols.
- Health-check paths.
- Healthy and Unhealthy target states.
- Target Group integration with ALB.

### 6. Auto Scaling Group (ASG)

Created an Auto Scaling Group to automatically manage EC2 instance provisioning.

Configured the Launch Template with the User Data automation script so newly launched instances could automatically install dependencies and start the Node.js application.

**Tasks performed:**
- Created an EC2 Launch Template.
- Added the User Data Bash script.
- Configured an Auto Scaling Group.
- Connected the Target Group.
- Configured multiple Availability Zones.
- Launched EC2 instances automatically.

**Observed configuration:**
- Instance type: `t3.micro`.
- Three EC2 instances.
- Instances distributed across multiple Availability Zones:
  - `ap-southeast-2a`
  - `ap-southeast-2c`

**Concepts learned:**
- Launch Templates.
- Auto Scaling Groups.
- Minimum, maximum and desired capacity.
- Automatic EC2 instance provisioning.
- Multi-AZ deployment.
- ASG and Target Group integration.
- Automated application deployment on newly launched instances.

### 7. API Load Testing Using Postman

Performed API load testing using Postman to observe application behavior under multiple requests.

**Test observations:**

| Metric | Result |
|---|---:|
| Total requests | 16,100 |
| Requests per second | 128.65 |
| Average response time | 2,290 ms |
| P90 response time | 10,750 ms |
| P95 response time | 14,765 ms |
| P99 response time | 14,915 ms |
| Peak CPU usage | 100% |
| Peak memory usage | 88.3% |

**Concepts learned:**
- API load testing.
- Concurrent virtual users.
- Requests per second (RPS).
- Average response time.
- Response time percentiles (P90, P95, P99).
- CPU and memory utilization.
- Application performance monitoring.
- Infrastructure behavior under load.

## How It Works

1. A client sends an HTTP request to the Application Load Balancer DNS.
2. The ALB receives the incoming request.
3. The ALB checks the registered targets' health.
4. It forwards the request to a healthy EC2 instance.
5. The Node.js application processes the request.
6. The response is returned to the client through the Load Balancer.
7. The Auto Scaling Group manages the EC2 instance fleet according to its configured capacity and scaling policies.

## Key Concepts Learned

- AWS EC2 instance creation and configuration.
- SSH key-based authentication.
- Ubuntu and Linux fundamentals.
- EC2 User Data automation.
- Bash scripting and Cloud-init.
- Automated application deployment.
- Node.js and npm installation.
- Git and GitHub integration.
- PM2 process management.
- AWS Security Groups.
- Inbound and outbound network rules.
- Application Load Balancer configuration.
- Listeners and Target Groups.
- Health checks and target monitoring.
- Auto Scaling Groups.
- Launch Templates.
- Minimum, maximum and desired capacity.
- Multi-AZ deployment.
- API load testing using Postman.
- Requests per second and response-time percentiles.
- CPU and memory utilization.

## Project Outcome

Successfully implemented an AWS-based Node.js deployment workflow using EC2, automated server provisioning, Security Groups, Application Load Balancer, Target Groups, and Auto Scaling Groups.

Automated the installation of application dependencies and deployment through EC2 User Data.

Configured multiple EC2 instances across Availability Zones and connected them to an Application Load Balancer through a Target Group.

Performed API load testing using Postman to observe request throughput, response times, and infrastructure resource utilization.

This project demonstrates the fundamentals of automated cloud deployment, horizontal scaling, traffic distribution, and application performance testing on AWS.

