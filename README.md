FrostGuard AI — Hyperlocal Winter Risk Shield for India

FrostGuard AI is built for Winter Hacks 2026 by WeMakeDevs in collaboration with AWS Builder Center. Every winter, India loses lives to cold waves, dense fog accidents, and crop frost damage, not because we do not have weather data, but because warnings are generic, in English, and not actionable. IMD warns an entire district, so a farmer, a driver, and a 70-year-old grandfather all get the same message and no one acts on it. FrostGuard AI solves this gap by warning one person, at PIN-code level, in their own language, based on who they are.

Problem We Solved

Current weather apps tell temperature and fog, but they do not tell a farmer to cover his crop tonight, they do not tell a driver to delay travel till 9:30 AM, and they do not tell an elderly person to avoid morning walk due to BP risk. Our project turns raw weather data into a personal decision. Weather data is old, personalized winter action is new.

What FrostGuard AI Does

User enters PIN code or city and selects persona from Farmer, Driver, Elderly, Student, and Parent, and selects language from Telugu, Hindi, and English. The app then shows Winter Risk Score from 0 to 100 in a colour gauge, where green is safe, yellow is moderate, orange is high, and red is danger. It shows temperature, fog visibility, wind chill, and night temperature cards. It then gives persona-based warning with 3 key risks and 3 action steps in simple language, which changes completely when persona changes. It gives Safe Action Window, for example your safe window to travel is 9:30 AM to 11:00 AM, with a timeline of danger hours and safe hours. It gives FrostGuard Explain, which compares yesterday risk vs today risk and explains why risk increased in simple words. It also gives Voice and Cartoon Alert, where a friendly avatar speaks the warning in Telugu, Hindi, or English for elderly and low-literacy users, with a shareable WhatsApp-style alert card.

What's New In This Project

No existing weather app gives one Winter Risk Score, persona-based advice, safe action window, yesterday vs today explanation, and regional language voice alert together. That combination is our novelty. We are not building another weather dashboard, we are building a winter decision system for Bharat users.

How We Used AWS

We built FrostGuard AI as an AWS-first serverless application. We used Amazon Bedrock as the core AI engine to generate personalized risk explanation and action steps based on weather data and user persona in Telugu, Hindi, and English. We used Amazon Polly to convert warnings into natural voice alerts for elderly and low-literacy users. We used AWS Lambda and Amazon API Gateway for serverless backend APIs for PIN-code lookup, Risk Score calculation, and Bedrock and Polly orchestration. We used Amazon DynamoDB to store persona, PIN code, language, and yesterday's risk score for FrostGuard Explain. We used Amazon S3 and Amazon CloudFront to host and deliver the frontend across India with low latency. For AWS open source, we used AWS Amplify for deployment and CI/CD and AWS SDK for JavaScript to integrate Bedrock, Polly, and DynamoDB.

Tech Stack

Frontend is React, TypeScript, Tailwind CSS, and shadcn-ui. Backend is AWS Lambda, API Gateway, and DynamoDB. AI and Voice is Amazon Bedrock and Amazon Polly. Hosting is Amazon S3, CloudFront, and AWS Amplify. Weather data is from Open-Meteo API.

AI Tools Disclosure

As per hackathon rules, we disclose that we used Lovable as an AI coding assistant to accelerate frontend UI development. The project idea, Winter Risk Score logic, persona-based prompt engineering, AWS architecture design, content, testing, and demo presentation were done by the team leader. We reviewed, modified, and understood all generated code before submission.

How To Run This Project

Clone this repository, install dependencies using npm install, and run the project locally using npm run dev. For AWS deployment, configure AWS credentials, deploy Lambda functions, enable Amazon Bedrock model access, configure Amazon Polly, create DynamoDB table for user risk history, and deploy frontend to S3 and CloudFront or AWS Amplify.

Live Demo and Video

Live Demo Link: Paste your Lovable deployed link here. YouTube Demo Video: Paste your YouTube link here. GitHub Repository: Paste your GitHub link here.

Team

I am a Product Lead, AI Architect, and Full-Stack Developer. I ideated the project, designed AWS architecture, built Risk Score logic, engineered Bedrock prompts, developed frontend flow, integrated services, and created demo and documentation.

Future Scope

In future we will add real-time WhatsApp alerts, crop-specific frost prediction, highway fog blackspot mapping, and integration with local administration for cold-wave emergency alerts.
