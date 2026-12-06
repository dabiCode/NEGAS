# Putting NEGAS online (Vercel + PythonAnywhere)

```
Customer ──► YOUR-SITE.vercel.app            React pages (Vercel)
                 │  /api/*, /media/*  ──────►  YOUR-USERNAME.pythonanywhere.com
                                               Django API, database, pictures

You ──► YOUR-USERNAME.pythonanywhere.com/admin/   Django admin
```

Customers only see the Vercel address. Vercel forwards `/api` and `/media` to Django on
PythonAnywhere (see `frontend/vercel.json`). You manage products and feedback in the admin on
PythonAnywhere.

> **Before you start:** Vercel's free (Hobby) plan is for non-commercial use only. A store counts
> as commercial, so Vercel may ask you to move to the Pro plan.

In the steps below, replace **`YOUR-USERNAME`** with your PythonAnywhere username and
**`YOUR-SITE`** with your Vercel project name.

---

## 1. Put the code on GitHub

Push this project to a GitHub repository (it can be private). `.gitignore` already leaves out
`backend/.env`, the database, `venv` and `node_modules`, so no passwords are uploaded.

## 2. PythonAnywhere: the backend

1. Sign up for a free **Beginner** account at <https://www.pythonanywhere.com>. Your username
   becomes your address: `YOUR-USERNAME.pythonanywhere.com`.
2. Open **Consoles → Bash** and run:

   ```bash
   git clone https://github.com/<your-github-name>/<your-repo>.git NEGAS
   cd NEGAS/backend
   python3.11 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   python -c "import secrets; print(secrets.token_urlsafe(50))"
   ```

   For a private repository, GitHub asks for a username and a
   [personal access token](https://github.com/settings/tokens) instead of a password.

   Copy the long random value printed by the last command.

3. Create the settings file:

   ```bash
   nano .env
   ```

   Paste this. Use the value you just copied, and put in your real names:

   ```
   DJANGO_SECRET_KEY=<paste the long random value here>
   DJANGO_DEBUG=False
   DJANGO_ALLOWED_HOSTS=YOUR-USERNAME.pythonanywhere.com,YOUR-SITE.vercel.app
   CSRF_TRUSTED_ORIGINS=https://YOUR-USERNAME.pythonanywhere.com
   CORS_ALLOWED_ORIGINS=https://YOUR-SITE.vercel.app
   FRONTEND_URL=https://YOUR-SITE.vercel.app
   ```

   No `DB_NAME` line means SQLite is used, which is right for PythonAnywhere's free plan.
   Save with `Ctrl+O`, `Enter`, then quit with `Ctrl+X`.

4. Set up the database, the admin user and the admin's styling:

   ```bash
   python manage.py migrate
   python manage.py seed_negas
   python manage.py createsuperuser
   python manage.py collectstatic --noinput
   ```

   Use a strong password for the admin user. Anyone on the internet can reach the login page.

5. Open the **Web** tab → **Add a new web app** → **Next** → **Manual configuration** →
   **Python 3.11**.

6. On the web app's page:
   - **Virtualenv:** `/home/YOUR-USERNAME/NEGAS/backend/venv`
   - **WSGI configuration file:** click the link, delete everything in it, and paste:

     ```python
     import os
     import sys

     path = "/home/YOUR-USERNAME/NEGAS/backend"
     if path not in sys.path:
         sys.path.insert(0, path)

     os.environ["DJANGO_SETTINGS_MODULE"] = "config.settings"

     from django.core.wsgi import get_wsgi_application
     application = get_wsgi_application()
     ```

     Click **Save**.
   - **Static files:** add two entries:

     | URL | Directory |
     |---|---|
     | `/static/` | `/home/YOUR-USERNAME/NEGAS/backend/staticfiles` |
     | `/media/` | `/home/YOUR-USERNAME/NEGAS/backend/media` |

   - **Force HTTPS:** turn it on.

7. Click the green **Reload** button, then check:
   - `https://YOUR-USERNAME.pythonanywhere.com/api/products/` shows a list of products.
   - `https://YOUR-USERNAME.pythonanywhere.com/admin/` shows a styled login page.

   If something is wrong, the **error log** link on the Web tab shows why.

## 3. Vercel: the website

1. In `frontend/vercel.json`, replace both `YOUR-USERNAME` with your PythonAnywhere username.
   Commit and push.
2. At <https://vercel.com>, choose **Add New → Project** and import your GitHub repository.
3. Set **Root Directory** to `frontend`. Leave the other settings as they are (Vite is detected
   from `vercel.json`) and click **Deploy**.
4. Open the address Vercel gives you. If it's different from what you put in `.env` on
   PythonAnywhere, update `DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS` and `FRONTEND_URL` there,
   then click **Reload** on the Web tab.

## 4. Finish setting up in the admin

At `https://YOUR-USERNAME.pythonanywhere.com/admin/`:
- **Site settings:** your Messenger, Discord and Facebook links, and the About text.
- **Products:** check the minimum orders and which coins are published.

### Moving products and feedback from your computer (optional)

Instead of re-entering everything, export your local data. On your computer, in `backend`:

```bat
venv\Scripts\python manage.py dumpdata networks products feedback orders site_settings --indent 2 -o data.json
```

Upload `data.json` (and the files in `backend\media\`, if any) to `NEGAS/backend/` on
PythonAnywhere using the **Files** tab. Then in the Bash console:

```bash
cd ~/NEGAS/backend && source venv/bin/activate
python manage.py loaddata data.json
```

## Keeping it running

- **Every month:** open the Web tab and click **Run until 1 month from today**. Free web apps
  are switched off if you don't. PythonAnywhere emails you a reminder before that happens.
- **Backups:** download `NEGAS/backend/db.sqlite3` and the `media` folder from the Files tab
  now and then.

## Updating the site after you change the code

Push your changes to GitHub. Vercel rebuilds the website by itself. For the backend, in a
PythonAnywhere Bash console:

```bash
cd ~/NEGAS && git pull
cd backend && source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --noinput
```

Then click **Reload** on the Web tab.
