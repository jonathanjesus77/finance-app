# Finance App (Django auth em /accounts/login + páginas em /finance/* + DRF API)

## Rodar (Conda)
conda create -n finance python=3.11 -y
conda activate finance
pip install -r backend/environment.txt
python backend/manage.py makemigrations
python backend/manage.py migrate
python backend/manage.py runserver

## URLs
- Login:            http://127.0.0.1:8000/accounts/login/
- Home/Dashboard:   http://127.0.0.1:8000/finance/home/
- Transações:       http://127.0.0.1:8000/finance/transactions/
- API base:         http://127.0.0.1:8000/api/

## Observações
- A API aceita **SessionAuthentication** (login via `/accounts/login`) e **JWT** (opcional). O frontend usa sessão + CSRF.
- Para produção, configure CSRF/CORS/domínios e `DEBUG=False`.