# GitHub Actions Deployment Guide for Lomaa IT Website

## Required Secrets
Set these in your GitHub repository settings > Secrets and variables > Actions:

- `FTP_SERVER`: Your Hostinger FTP server (e.g., ftp.your-domain.com)
- `FTP_USERNAME`: Your FTP username
- `FTP_PASSWORD`: Your FTP password

## Deployment Process

### Automatic Deployment
- Every push to the `main` branch triggers automatic deployment
- The workflow builds the Next.js app and deploys to Hostinger

### Manual Deployment  
- Go to Actions tab > Deploy Next.js App to Hostinger > Run workflow

## Optimizations Made

### 1. Dependency Caching
- ✅ Uses npm cache to speed up builds (saves 2-5 minutes per build)
- ✅ Uses `npm ci` instead of `npm install` for faster, reproducible builds

### 2. Build Performance
- ✅ Updated to Node.js 20 LTS for better performance
- ✅ Shallow clone for faster checkout
- ✅ Production environment variables
- ✅ Build verification steps

### 3. Security Improvements
- ✅ Updated to latest action versions (v4)
- ✅ Disabled `dangerous-clean-slate` (safer deployments)
- ✅ Added file exclusions for security
- ✅ Added timeout limits

### 4. Monitoring & Debugging
- ✅ Build output verification
- ✅ Bundle size reporting
- ✅ Better error messages
- ✅ Post-deployment confirmation

### 5. CI/CD Best Practices
- ✅ Separate CI workflow for pull requests
- ✅ Type checking and linting
- ✅ Manual deployment trigger option
- ✅ Concurrent FTP uploads for speed

## Next Steps (Optional Improvements)

1. **Add Environment-Specific Deployments**:
   ```yaml
   # Add staging environment
   - staging (deploys to staging.your-domain.com)
   - production (deploys to your-domain.com)
   ```

2. **Add Slack/Discord Notifications**:
   ```yaml
   - name: Notify team
     uses: 8398a7/action-slack@v3
   ```

3. **Add Performance Monitoring**:
   ```yaml
   - name: Lighthouse CI
     uses: treosh/lighthouse-ci-action@v9
   ```

4. **Consider CDN Deployment**:
   - Cloudflare Pages
   - Vercel
   - Netlify (often faster than FTP)

## Troubleshooting

### Common Issues:
1. **Build fails**: Check Node.js version compatibility
2. **FTP timeout**: Increase timeout or reduce concurrency
3. **Missing files**: Check exclude patterns
4. **Cache issues**: Clear GitHub Actions cache

### Debug Commands:
```bash
# Local testing
npm ci
npm run build
ls -la out/

# FTP test (local)
npm install -g ftp-deploy
```
