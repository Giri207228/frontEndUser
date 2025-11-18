scp -P 7576 -r .\dist\ root@103.168.19.113:/var/www/otr-frontend
ssh -p 7576 root@103.168.19.113 "sudo systemctl reload nginx"
