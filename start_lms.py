"""
Self-healing launcher for Acadex LMS (100% Python + Django).
Automatically creates .venv and installs requirements.txt if missing on cold starts,
then runs Django check / migrate / seed_lms / runserver on port 3000.
"""
import os
import subprocess
import sys
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
VENV_DIR = BASE_DIR / '.venv'
VENV_PYTHON = VENV_DIR / 'bin' / 'python'
REQ_FILE = BASE_DIR / 'requirements.txt'
GET_PIP_URL = 'https://bootstrap.pypa.io/get-pip.py'


def _has_dependencies(py_exec: str) -> bool:
    check_code = (
        'import django, pandas, openpyxl, PIL, pypdf, docx, reportlab; '
        'from google import genai'
    )
    res = subprocess.run(
        [py_exec, '-c', check_code],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    return res.returncode == 0


def ensure_python_env() -> str:
    # 1. Check if .venv already has all dependencies
    if VENV_PYTHON.exists() and _has_dependencies(str(VENV_PYTHON)):
        return str(VENV_PYTHON)

    # 2. Check if current system python already has all dependencies
    if _has_dependencies(sys.executable):
        return sys.executable

    # 3. Bootstrap .venv and install requirements.txt
    print('[Acadex LMS] Bootstrapping Python virtual environment (.venv)...', flush=True)
    if not VENV_PYTHON.exists():
        res = subprocess.run([sys.executable, '-m', 'venv', str(VENV_DIR)], stderr=subprocess.PIPE, text=True)
        if res.returncode != 0:
            subprocess.run([sys.executable, '-m', 'venv', '--without-pip', str(VENV_DIR)], check=True)

    pip_check = subprocess.run(
        [str(VENV_PYTHON), '-m', 'pip', '--version'],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    if pip_check.returncode != 0:
        tmp_get_pip = Path('/tmp/acadex_get_pip.py')
        print('[Acadex LMS] Installing pip into .venv...', flush=True)
        urllib.request.urlretrieve(GET_PIP_URL, tmp_get_pip)
        try:
            subprocess.run([str(VENV_PYTHON), str(tmp_get_pip), '--quiet'], check=True)
        finally:
            tmp_get_pip.unlink(missing_ok=True)

    print('[Acadex LMS] Installing Python packages from requirements.txt...', flush=True)
    subprocess.run(
        [str(VENV_PYTHON), '-m', 'pip', 'install', '-q', '-r', str(REQ_FILE)],
        check=True,
    )
    return str(VENV_PYTHON)


def main() -> None:
    mode = sys.argv[1] if len(sys.argv) > 1 else 'dev'
    if mode == 'lint':
        subprocess.run([sys.executable, '-m', 'compileall', '-q', 'core', 'lms_project', 'manage.py'], check=True)
        return

    py = ensure_python_env()

    if mode == 'build':
        subprocess.run([py, 'manage.py', 'check'], check=True)
        return

    if mode == 'preview':
        os.execv(py, [py, 'manage.py', 'runserver', '0.0.0.0:3000'])

    # Default: dev
    subprocess.run([py, 'manage.py', 'migrate', '--noinput'], check=True)
    subprocess.run([py, 'manage.py', 'seed_lms'], check=True)
    os.execv(py, [py, 'manage.py', 'runserver', '0.0.0.0:3000'])


if __name__ == '__main__':
    main()
