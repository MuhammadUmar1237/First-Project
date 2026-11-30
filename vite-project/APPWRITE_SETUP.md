# Appwrite Contact Setup Guide

Your portfolio uses the Appwrite Web SDK (`src/lib/appwrite.js`) so visitors can send you messages directly from the **Contact Me** form.

## 1. Create an Appwrite Project
1. Go to [Appwrite Cloud](https://cloud.appwrite.io/) and create a project.
2. Under **Overview -> Platforms**, add a **Web** platform with `localhost` (and your production domain later).
3. Copy your **Project ID** and **API Endpoint** (`https://cloud.appwrite.io/v1`).

## 2. Create `.env` in `vite-project`
Copy `.env.example` to `.env`:
```env
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
VITE_APPWRITE_FUNCTION_ID=your_function_id
```

## 3. (Recommended) Store Messages in Appwrite Database
1. Create a Database and a Collection (e.g. `messages`).
2. Add string attributes: `name` (required), `email` (required), `message` (required).
3. In Collection **Settings -> Permissions**, add role **Any** with **Create** permission so visitors can submit the form.

## 4. Forward Messages to `umarprogrammer24@gmail.com`
Deploy the included Appwrite Function from `appwrite-function/contact-email/`:
1. Create a Node.js Function in Appwrite Console (Execute access: **Any**).
2. Add Function Environment Variables:
   - `SMTP_HOST`: `smtp.gmail.com`
   - `SMTP_PORT`: `465`
   - `SMTP_USER`: your Gmail address
   - `SMTP_PASS`: your Gmail App Password
   - `RECEIVER_EMAIL`: `umarprogrammer24@gmail.com`
3. Deploy `appwrite-function/contact-email` and paste the **Function ID** into `VITE_APPWRITE_FUNCTION_ID` in `.env`.
