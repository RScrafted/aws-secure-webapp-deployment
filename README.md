## 1. Node.js App — AWS Deployment

This project demonstrates **AWS infrastructure setup** and **secure deployment** of a Node.js web application.
The application fetches live weather data from [WeatherAPI.com](https://www.weatherapi.com/) and displays it in a browser UI.

The focus of this project:

* Creating and configuring AWS resources securely
* Deploying a working Node.js web app on AWS EC2
* Keeping API keys private by using `.env` (excluded via `.gitignore`)

### 1.1. Notes

* `.env` is excluded via `.gitignore` for security, therefore, each deployment requires manually creating `.env`
* Feel free to leave your thoughts in discussion. And star the repo if you like the detailed approach.

### 1.2. Flow Diagram

```mermaid
flowchart TB
    subgraph Local
        A[Clone repo] --> B[Run setup.sh]
        B --> C[Create .env]
        C --> D[npm install & npm start]
        D --> E[Open localhost:3000]
    end

    subgraph AWS
        F[Create IAM user & EC2] --> G[SSH to EC2]
        G --> A
        E --> H[Visit public-ip:3000]
    end
```

---

## 2. **Common Setup Steps**

These steps are the same whether you are running locally or on AWS.

1. **Clone the repository**

   ```bash
   git clone https://github.com/RScrafted/aws-secure-webapp-deployment.git --progress
   cd aws-secure-webapp-deployment
   ```

2. **Run the setup script** — Installs Git, Node.js, and npm

   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

3. **Create `.env` file** *(manual step — keeps API key private)*

   ```env
   PORT=3000
   WEATHER_API_KEY=your_api_key_here
   ```

4. **Install dependencies and start the application**

   ```bash
   cd aws-secure-webapp-deployment
   npm install
   npm start
   ```

5. **Test in browser**

   * Local: `http://localhost:3000`
   * AWS: `http://<public-ip>:3000`

---

### 2.1. 💻 Local Test

Just follow the **Common Setup Steps** on your local machine.

---

### 2.2. ☁️ AWS Test

1. **Create IAM user**

   * Go to **AWS IAM**
   * Create user with **Management Console access**
   * Add to group **aws-secure-webapp-deployment**
   * Attach `AmazonEC2FullAccess` policy to group

2. **Log in** with the new IAM credentials and open **AWS Console**.

3. **Launch EC2 instance**

   * OS: **Ubuntu**
   * Download `.pem` key (e.g., `setup.pem`)
   * Create security group — allow inbound on port 3000
   * Note the **public IP address**

4. **Set permissions and connect**

   ```bash
   chmod 400 setup.pem
   ssh -i "setup.pem" ec2-user@<public-ip>
   ```

5. **Follow the Common Setup Steps** inside the EC2 instance.

---

> [!IMPORTANT]
> Delete EC2 instance after the test to avoid unexpected AWS charges. Deleting IAM user and security group is optional but recommended.