<img width="1905" height="880" alt="Screenshot 2026-07-16 163332" src="https://github.com/user-attachments/assets/0c659cc5-9303-4ddc-8bf4-329690d39bbb" />

# 🚀 Deployment on AWS EC2 with Nginx

This project demonstrates an end-to-end machine learning deployment pipeline by building and hosting a **Real Estate Price Prediction Web Application**.

## 📌 Project Workflow

The project consists of the following stages:

1. Build a **Linear Regression** model using the Bengaluru House Prices dataset.
2. Perform data preprocessing and feature engineering.
3. Train and evaluate the machine learning model using Scikit-learn.
4. Save the trained model using Pickle.
5. Develop a **Flask REST API** to serve predictions.
6. Build a responsive frontend using **HTML, CSS, and JavaScript**.
7. Deploy the complete application on an **AWS EC2** instance using **Nginx** as a reverse proxy.

---

# 🛠 Technologies Used

- Python
- NumPy
- Pandas
- Matplotlib
- Scikit-learn
- Flask
- HTML
- CSS
- JavaScript
- AWS EC2
- Nginx
- Jupyter Notebook
- Visual Studio Code

---

# 📊 Machine Learning Concepts Covered

- Data Cleaning
- Exploratory Data Analysis (EDA)
- Outlier Detection & Removal
- Feature Engineering
- Dimensionality Reduction
- Hyperparameter Tuning using GridSearchCV
- K-Fold Cross Validation
- Linear Regression Model Training

---

# ☁ AWS EC2 Deployment

## Step 1: Create an EC2 Instance

- Launch an Ubuntu EC2 instance.
- In the Security Group, allow:
  - SSH (Port 22)
  - HTTP (Port 80)

Connect to your instance:

```bash
ssh -i "<your-key>.pem" ubuntu@<your-ec2-public-ip>
```

---

## Step 2: Install Nginx

```bash
sudo apt update
sudo apt install nginx
```

Check the status:

```bash
sudo service nginx status
```

Useful commands:

```bash
sudo service nginx start
sudo service nginx stop
sudo service nginx restart
```

Open your EC2 Public IP in a browser.

If you see:

```
Welcome to nginx!
```

then Nginx has been installed successfully.

---

## Step 3: Upload the Project

Upload the project to your EC2 instance using **Git** or **WinSCP**.

Project location:

```text
/home/ubuntu/BangloreHomePrices
```

---

## Step 4: Configure Nginx

Create the configuration file:

```bash
sudo nano /etc/nginx/sites-available/bhp.conf
```

Add the following configuration:

```nginx
server {
    listen 80;
    server_name bhp;

    root /home/ubuntu/BangloreHomePrices/client;
    index app.html;

    location /api/ {
        rewrite ^/api(.*) $1 break;
        proxy_pass http://127.0.0.1:5000;
    }
}
```

Enable the configuration:

```bash
sudo ln -s /etc/nginx/sites-available/bhp.conf /etc/nginx/sites-enabled/
```

Remove the default configuration:

```bash
sudo unlink /etc/nginx/sites-enabled/default
```

Restart Nginx:

```bash
sudo service nginx restart
```

---

## Step 5: Install Python Dependencies

```bash
sudo apt install python3-pip
```

Install required packages:

```bash
sudo pip3 install -r /home/ubuntu/BangloreHomePrices/server/requirements.txt
```

---

## Step 6: Start the Flask Server

```bash
python3 /home/ubuntu/BangloreHomePrices/server/server.py
```

The Flask application will start on:

```text
http://127.0.0.1:5000
```

---

## Step 7: Access the Application

Open your browser and visit:

```text
http://<your-ec2-public-ip>
```

Nginx receives incoming requests on **Port 80** and forwards API requests to the Flask application running on **Port 5000**.

```
Browser
      │
      ▼
Nginx (Port 80)
      │
      ▼
Flask (Port 5000)
      │
      ▼
Machine Learning Model
      │
      ▼
Prediction Response
```

The application is now fully deployed and accessible over the internet.

---

# 🎯 Features

- Real Estate Price Prediction
- Interactive Web Interface
- Flask REST API
- Nginx Reverse Proxy
- AWS EC2 Cloud Deployment
- Production-ready Deployment Architecture

---

# 📂 Project Architecture

```
Browser
      │
      ▼
Nginx Reverse Proxy
      │
      ▼
Flask Server
      │
      ▼
Machine Learning Model
      │
      ▼
Prediction Result
```
