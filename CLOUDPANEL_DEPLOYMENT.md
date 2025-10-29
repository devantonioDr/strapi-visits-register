# 🚀 Despliegue en CloudPanel

## Pasos para desplegar Strapi en CloudPanel

### 1. **Preparar el Servidor**
```bash
# En CloudPanel, crear:
# - Sitio web (Node.js)
# - Base de datos MySQL
# - Dominio/subdominio
```

### 2. **Configurar Base de Datos**
```sql
-- Crear base de datos
CREATE DATABASE familiacuts_strapi;
CREATE USER 'familiacuts_user'@'localhost' IDENTIFIED BY 'tu_password_seguro';
GRANT ALL PRIVILEGES ON familiacuts_strapi.* TO 'familiacuts_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. **Variables de Entorno en CloudPanel**
```
NODE_ENV=production
HOST=0.0.0.0
PORT=1337
DATABASE_CLIENT=mysql
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_NAME=familiacuts_strapi
DATABASE_USERNAME=familiacuts_user
DATABASE_PASSWORD=tu_password_seguro
APP_KEYS=key1,key2,key3,key4
API_TOKEN_SALT=tu_api_token_salt
ADMIN_JWT_SECRET=tu_admin_jwt_secret
TRANSFER_TOKEN_SALT=tu_transfer_token_salt
JWT_SECRET=tu_jwt_secret
```

### 4. **Comandos de Despliegue**
```bash
# Instalar dependencias
npm ci --production

# Construir la aplicación
npm run build

# Iniciar la aplicación
npm start
```

### 5. **Configurar Nginx (Automático en CloudPanel)**
```nginx
location / {
    proxy_pass http://localhost:1337;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_cache_bypass $http_upgrade;
}
```

### 6. **Configurar SSL**
- CloudPanel maneja SSL automáticamente
- Usar Let's Encrypt para certificados gratuitos

### 7. **Backup y Monitoreo**
- Configurar backups automáticos de la base de datos
- Monitorear logs de la aplicación
- Configurar alertas de uptime

## 🔧 Comandos Útiles

```bash
# Ver logs
pm2 logs familiacuts-strapi

# Reiniciar aplicación
pm2 restart familiacuts-strapi

# Ver estado
pm2 status

# Backup de base de datos
mysqldump -u familiacuts_user -p familiacuts_strapi > backup.sql
```

## 📝 Notas Importantes

1. **Seguridad**: Cambiar todas las contraseñas por defecto
2. **Performance**: Configurar PM2 para gestión de procesos
3. **Monitoreo**: Configurar alertas de error
4. **Backup**: Programar backups regulares
5. **Updates**: Mantener Strapi actualizado
