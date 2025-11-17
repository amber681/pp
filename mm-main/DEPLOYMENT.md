# 🚀 ParkManager Deployment Guide

Complete guide to deploying ParkManager to production.

## 📋 Pre-Deployment Checklist

- [ ] Firebase authentication is configured
- [ ] MongoDB is set up (local or cloud)
- [ ] Environment variables are set
- [ ] All tests pass: `pnpm test`
- [ ] Build succeeds: `pnpm build`
- [ ] Admin account is created in Firebase

## 🌐 Deployment Options

### Option 1: Netlify (Recommended for Beginners)

#### Prerequisites

- Netlify account
- GitHub repository (optional but recommended)

#### Steps

1. **Connect Repository**
   - Go to [Netlify](https://app.netlify.com)
   - Click "New site from Git"
   - Select your repository
   - Authorize Netlify

2. **Configure Build Settings**
   - Build command: `pnpm build`
   - Publish directory: `dist`
   - Node version: 18

3. **Set Environment Variables**

   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/parking-system
   ```

4. **Deploy**
   - Click "Deploy site"
   - Wait for build to complete
   - Your site is now live!

#### Post-Deployment

- Update Firebase redirect URIs with your Netlify URL
- Test authentication flows
- Verify database connections

### Option 2: Vercel

#### Prerequisites

- Vercel account
- GitHub repository

#### Steps

1. **Import Project**
   - Go to [Vercel](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository

2. **Configure Project**
   - Framework: Other
   - Build command: `pnpm build`
   - Output directory: `dist`

3. **Environment Variables**
   - Add `MONGODB_URI` with your MongoDB connection string
   - Keep Firebase config in code

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete

### Option 3: Docker (Advanced)

#### Build Docker Image

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy files
COPY package.json pnpm-lock.yaml ./
COPY . .

# Install dependencies
RUN pnpm install --frozen-lockfile

# Build
RUN pnpm build

# Expose port
EXPOSE 3000

# Start server
CMD ["pnpm", "start"]
```

#### Build and Run

```bash
# Build image
docker build -t parkmanager:latest .

# Run container
docker run -p 3000:3000 \
  -e MONGODB_URI="mongodb://mongo:27017/parking-system" \
  parkmanager:latest
```

### Option 4: Manual VPS Deployment

#### Prerequisites

- VPS with Node.js 18+
- MongoDB installed or remote connection
- Git installed

#### Steps

1. **SSH into Server**

   ```bash
   ssh user@your-server.com
   ```

2. **Clone Repository**

   ```bash
   cd /var/www
   git clone https://github.com/your/repo.git parkmanager
   cd parkmanager
   ```

3. **Install Dependencies**

   ```bash
   npm install -g pnpm
   pnpm install
   ```

4. **Set Environment Variables**

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   nano .env
   ```

5. **Build Application**

   ```bash
   pnpm build
   ```

6. **Setup Process Manager (PM2)**

   ```bash
   npm install -g pm2
   pm2 start "pnpm start" --name parkmanager
   pm2 startup
   pm2 save
   ```

7. **Setup Nginx Reverse Proxy**

   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

8. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

## 🗄️ Database Setup for Production

### MongoDB Atlas (Cloud)

1. **Create Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free account

2. **Create Cluster**
   - Click "Create" → "Deploy a cloud database"
   - Select "Free" tier
   - Choose region close to users
   - Click "Create"

3. **Create Database User**
   - Go to Database Access
   - Click "Add New Database User"
   - Set username and password
   - Keep password secure!

4. **Get Connection String**
   - Go to "Databases" → "Connect"
   - Click "Drivers"
   - Copy connection string
   - Replace `<username>` and `<password>`

5. **Update Environment Variable**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/parking-system
   ```

### Self-Hosted MongoDB

1. **Install MongoDB**

   ```bash
   # Ubuntu/Debian
   sudo apt-get install -y mongodb

   # CentOS/RHEL
   sudo yum install -y mongodb-org
   ```

2. **Start MongoDB Service**

   ```bash
   sudo systemctl start mongod
   sudo systemctl enable mongod
   ```

3. **Create Database User**

   ```bash
   mongo
   > use parking-system
   > db.createUser({
     user: "parkmanager",
     pwd: "securepassword",
     roles: ["readWrite"]
   })
   ```

4. **Update Connection String**
   ```
   MONGODB_URI=mongodb://parkmanager:securepassword@localhost:27017/parking-system
   ```

## 🔒 Security Best Practices

### Environment Variables

- Never commit `.env` file
- Use `.env.example` for template
- Rotate secrets regularly
- Use strong passwords (20+ characters)

### Firebase

- Enable reCAPTCHA for auth
- Set authorized domains
- Enable email verification
- Configure password policies

### MongoDB

- Use strong passwords
- Enable authentication
- Use VPC/network isolation
- Regular backups
- Monitor access logs

### HTTPS

- Use SSL/TLS certificates
- Redirect HTTP to HTTPS
- Keep certificates updated
- Test with SSL checkers

### API Security

- Implement rate limiting
- Add CORS properly
- Validate all inputs
- Use HTTPS only
- Monitor for attacks

## 📊 Monitoring & Logging

### Error Tracking

Use Sentry for error monitoring:

1. Create Sentry account
2. Add to `package.json`
3. Initialize in `client/App.tsx`
4. Configure alerts

### Performance Monitoring

- Use browser DevTools
- Monitor API response times
- Track database queries
- Check memory usage

### Uptime Monitoring

- Use Pingdom or UptimeRobot
- Monitor critical endpoints
- Set up alerts
- Track 99.9% uptime goal

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2

      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: 18

      - name: Install pnpm
        run: npm install -g pnpm

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Run tests
        run: pnpm test

      - name: Build
        run: pnpm build

      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v1.2
        with:
          publish-dir: "./dist"
          production-branch: main
          github-token: ${{ secrets.GITHUB_TOKEN }}
          deploy-message: "Automated Deployment"
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

## 🧪 Testing Before Deployment

```bash
# Type checking
pnpm typecheck

# Run tests
pnpm test

# Build check
pnpm build

# Start production server
pnpm start
```

## 📱 Mobile Compatibility

- Test on iOS Safari
- Test on Android Chrome
- Test on tablet devices
- Verify touch interactions
- Check responsive breakpoints

## 📈 Performance Optimization

### Frontend

- Enable code splitting
- Optimize images
- Minify CSS/JS
- Use lazy loading
- Cache assets

### Backend

- Use database indexes
- Implement caching
- Optimize queries
- Use compression
- Monitor resources

### Deployment

- Use CDN for static files
- Enable gzip compression
- Set cache headers
- Use load balancing
- Monitor performance

## 🚨 Rollback Plan

If deployment fails:

1. **Netlify**
   - Go to "Deploys"
   - Select previous successful deploy
   - Click "Publish deploy"

2. **Vercel**
   - Go to "Deployments"
   - Find previous working version
   - Click "Redeploy"

3. **Manual VPS**
   ```bash
   git log --oneline
   git revert <commit-hash>
   pnpm build
   pm2 restart parkmanager
   ```

## 📞 Support & Troubleshooting

### Common Deployment Issues

**502 Bad Gateway**

- Check if app is running
- Verify environment variables
- Check MongoDB connection

**CORS Errors**

- Update Firebase authorized domains
- Configure CORS properly
- Check origin headers

**Database Connection Failed**

- Verify connection string
- Check network access
- Verify credentials
- Check firewall rules

### Get Help

- Check application logs
- Review error messages
- Consult documentation
- Contact support team

---

**Deploy with confidence! 🚀**
