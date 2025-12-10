---
sidebar_position: 2
---

# 🤖 ROS2 Basics

Welcome to the foundational module on ROS2, the core operating system for our humanoid robotics projects. This section is designed to quickly bring you up to speed on the essential concepts and tools you'll need.

## 🎯 Core Objectives

By the end of this two-week module, you will be able to:
- **Understand the ROS2 Ecosystem**: Grasp the roles of nodes, topics, services, and actions.
- **Master ROS2 Command-Line Tools**: Use `ros2 topic`, `ros2 node`, `ros2 service`, and other essential commands.
- **Develop Simple ROS2 Applications**: Write basic publisher and subscriber nodes in Python.
- **Launch and Manage Complex Systems**: Create and use launch files to manage multi-node applications.

## 📚 Weeks 1-2: Getting Started with ROS2

This initial phase is all about getting your hands dirty and building a solid foundation.

### Topics Covered
- **Introduction to ROS2**: What it is, why it's used, and its core philosophy.
- **Installation**: Setting up ROS2 on your development environment (Ubuntu with Docker recommended).
- **Core Concepts**:
    - **Nodes**: The processes that perform computation.
    - **Topics**: The buses over which nodes exchange messages.
    - **Messages**: The data structure for topic communication.
    - **Services**: Request/response communication.
    - **Actions**: Long-running tasks with feedback.
- **Practical Exercises**:
    1. **"Hello, World!" in ROS2**: Creating a simple publisher and subscriber.
    2. **Inspecting a System**: Using command-line tools to understand a running ROS2 system.
    3. **Creating a Simple Service**: Building a service that adds two integers.

---

## 📚 Weeks 3-5: Diving Deeper into ROS2

With the basics under your belt, this period focuses on building more complex and robust robotic applications. We'll explore advanced communication patterns, system integration, and best practices.

### Core Objectives for Weeks 3-5
- **Advanced Communication**: Master the use of services and actions for complex interactions.
- **System Integration**: Learn to use launch files to create and manage complex, multi-node systems.
- **Data Handling**: Understand how to work with different message types and create custom messages.
- **Best Practices**: Write clean, reusable, and maintainable ROS2 code.

---

### Week 3: Services and Custom Messages

This week, we move beyond simple topic-based communication and explore the power of services and custom data types.

#### Topics Covered
- **ROS2 Services Revisited**:
  - In-depth look at the request/response model.
  - When to use services vs. topics.
  - Error handling and persistent connections.
- **Creating Custom Messages (`.msg`) and Services (`.srv`)**:
  - Defining your own data structures for communication.
  - The build process for custom interfaces.
- **Practical Exercises**:
  1. **Build a "Calculator" Service**: Create a service that can perform multiple mathematical operations (add, subtract, multiply, divide) based on the request.
  2. **Custom Message for Robot Status**: Define a custom message that includes robot ID, temperature, and battery level. Create a publisher that broadcasts this status.
  3. **Integrate and Test**: Write a client node that calls the calculator service and a subscriber that logs the robot status.

### Week 4: Launch Files and Parameters

Managing a single node is easy. Managing a dozen is not. This week, we learn to automate the startup and configuration of our entire robotics system.

#### Topics Covered
- **Introduction to Launch Files**:
  - What they are and why they are essential.
  - Writing launch files in Python.
- **Core Launch Concepts**:
  - Launching multiple nodes.
  - Remapping topic names.
  - Setting parameters for nodes.
  - Including other launch files.
- **ROS2 Parameters**:
  - What are parameters and how to use them.
  - Setting and getting parameters from the command line and launch files.
- **Practical Exercises**:
  1. **Create a Multi-Node Launch File**: Write a launch file that starts your calculator service, the robot status publisher, and the client/subscriber nodes from Week 3.
  2. **Parameterize Your Nodes**: Modify the robot status publisher to take the robot's ID and publishing frequency as parameters from the launch file.
  3. **Dynamic Configurations**: Experiment with remapping the `/robot_status` topic to `/robot_1_status` directly from the launch file.

### Week 5: Actions and Putting It All Together

Actions are for long-running tasks where you need continuous feedback. Think navigation, manipulation, or complex sensing routines. This week, we master actions and integrate everything we've learned.

#### Topics Covered
- **Introduction to ROS2 Actions**:
  - The goal/feedback/result model.
  - When to use actions vs. services or topics.
- **Implementing an Action Server and Client**:
  - Defining an action (`.action` file).
  - Building an action server that executes a task.
  - Building an action client that sends a goal and tracks feedback/results.
- **Project: Mock Robotic Arm Control**:
  - **Goal**: Simulate moving a robotic arm to a target position.
  - **Action Definition**: Create a `MoveArm.action` with a `target_position` (goal), `current_position` (feedback), and `final_position` (result).
  - **Action Server**:
    - Receives a target position.
    - "Moves" the arm step-by-step (e.g., in a loop with a `time.sleep`).
    - Publishes feedback (current position) at each step.
    - Returns the final position when the goal is reached.
  - **Action Client**:
    - Sends a target position to the action server.
    - Prints the feedback to the console as it's received.
    - Prints the final result upon completion.
  - **Integration**: Launch the action server and client using a launch file.
