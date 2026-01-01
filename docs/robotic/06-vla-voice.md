---
sidebar_position: 6
title: "Chapter 6: Vision-Language-Action"
sidebar_label: "6. VLA"
---

# Vision-Language-Action (VLA)

**Weeks 11–12**

## 🎯 Goal

This is where the magic happens. We connect the **Body (ROS 2)** to the **Mind (LLMs)**.  
The goal is to allow the robot to understand natural language commands.

---

## 🧠 Key Topics

### 1. OpenAI Whisper (Ears)

- Converting raw audio from the robot’s microphone into text  
- Handling noise in a physical environment  

### 2. Cognitive Planning (Brain)

- Using an LLM (such as GPT-4o or LLaMA) to break down a command  
- **Input:** “Clean the room”  
- **LLM Output:**  
  `[navigate_to_table(), find_trash(), pick_up_trash(), navigate_to_bin(), drop_trash()]`

### 3. Vision-Language-Action Models

- Models that process both **images** and **text** to output **robot actions** directly  

---

## 💡 Info Integration

We will write a Python ROS 2 node that listens to voice input, sends it to Whisper, and publishes the recognized command to a ROS 2 topic (`/voice_command`).

---

## 💻 Code Snippet: Voice to ROS 2

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
import whisper

class VoiceNode(Node):
    def __init__(self):
        super().__init__('voice_ear')
        self.publisher_ = self.create_publisher(String, '/human_command', 10)
        self.model = whisper.load_model("base")

    def listen_and_publish(self):
        # Simulated audio capture
        result = self.model.transcribe("audio.mp3")
        msg = String()
        msg.data = result["text"]
        self.publisher_.publish(msg)
