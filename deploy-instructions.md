# Deployment Instructions for lenglifashion.com

## 🚀 Production Build Complete
Your project has been successfully built and is ready for deployment!

## 📂 Built Files Location
The production-ready files are in the `dist/` folder:
- `dist/index.html` - Main HTML file
- `dist/assets/` - All CSS, JS, and image assets

## 🔧 Server Requirements
- Node.js server or static file hosting
- Web server (Nginx/Apache recommended)
- SSL certificate for HTTPS

## 📋 Step-by-Step Deployment Instructions

### Step 1: Connect to Your Server
```bash
ssh root@5.78.151.212
```
Enter password: `FhTxcxTjjTiccMKwmUXi`

### Step 2: Prepare Web Directory
```bash
# Create web directory if it doesn't exist
mkdir -p /var/www/lenglifashion.com

# Set proper permissions
chown -R www-data:www-data /var/www/lenglifashion.com
chmod -R 755 /var/www/lenglifashion.com
```

### Step 3: Upload Built Files
From your local machine (in the project directory):

**Option A: Using SCP**
```bash
scp -r dist/* root@5.78.151.212:/var/www/lenglifashion.com/
```

**Option B: Using rsync**
```bash
rsync -avz dist/ root@5.78.151.212:/var/www/lenglifashion.com/
```

### Step 4: Configure Nginx (Recommended)

Create Nginx configuration:
```bash
nano /etc/nginx/sites-available/lenglifashion.com
```

Add this configuration:
```nginx
server {
    listen 80;
    server_name lenglifashion.com www.lenglifashion.com;
    
    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name lenglifashion.com www.lenglifashion.com;
    
    # SSL Configuration (you'll need to set up SSL certificates)
    ssl_certificate /path/to/your/certificate.crt;
    ssl_certificate_key /path/to/your/private.key;
    
    root /var/www/lenglifashion.com;
    index index.html;
    
    # Handle React Router (SPA routing)
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
}
```

### Step 5: Enable Site and Restart Nginx
```bash
# Enable the site
ln -s /etc/nginx/sites-available/lenglifashion.com /etc/nginx/sites-enabled/

# Test configuration
nginx -t

# Restart Nginx
systemctl restart nginx
```

### Step 6: Set up SSL Certificate (Let's Encrypt)
```bash
# Install Certbot
apt update
apt install certbot python3-certbot-nginx

# Get SSL certificate
certbot --nginx -d lenglifashion.com -d www.lenglifashion.com
```

### Step 7: Update DNS Records
Make sure your domain points to your server:
- A Record: lenglifashion.com → 5.78.151.212
- A Record: www.lenglifashion.com → 5.78.151.212

## 🔧 Alternative: Simple Apache Configuration

If you prefer Apache:
```bash
# Install Apache if not installed
apt install apache2

# Enable required modules
a2enmod rewrite
a2enmod ssl

# Create virtual host
nano /etc/apache2/sites-available/lenglifashion.com.conf
```

Apache configuration:
```apache
<VirtualHost *:80>
    ServerName lenglifashion.com
    ServerAlias www.lenglifashion.com
    DocumentRoot /var/www/lenglifashion.com
    
    # Redirect to HTTPS
    Redirect permanent / https://lenglifashion.com/
</VirtualHost>

<VirtualHost *:443>
    ServerName lenglifashion.com
    ServerAlias www.lenglifashion.com
    DocumentRoot /var/www/lenglifashion.com
    
    # SSL Configuration
    SSLEngine on
    SSLCertificateFile /path/to/certificate.crt
    SSLCertificateKeyFile /path/to/private.key
    
    # Handle React Router
    <Directory /var/www/lenglifashion.com>
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
        
        RewriteEngine On
        RewriteBase /
        RewriteRule ^index\.html$ - [L]
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteCond %{REQUEST_FILENAME} !-d
        RewriteRule . /index.html [L]
    </Directory>
</VirtualHost>
```

## ✅ Verification Steps

1. **Check website loads**: Visit https://lenglifashion.com
2. **Test e-commerce features**:
   - Add products to cart
   - Go through checkout process
   - Verify order tracking works
3. **Test on mobile devices**
4. **Check SSL certificate**: Should show secure padlock

## 🔄 Future Updates

To update the website:
1. Run `npm run build` locally
2. Upload new `dist/` files to replace existing ones
3. Clear browser cache to see changes

## 📞 Need Help?

If you encounter any issues during deployment, please let me know and I can help troubleshoot specific problems!

## 🎉 Your E-commerce Features

Once deployed, your website will have:
- ✅ Complete shopping cart system
- ✅ Interac e-Transfer checkout with official logo
- ✅ Order tracking system
- ✅ Responsive design for all devices
- ✅ Professional product catalog
- ✅ Contact forms and customer support info
