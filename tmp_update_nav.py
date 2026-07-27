from pathlib import Path
import re

root = Path('.')
files = sorted([p for p in root.glob('*.html') if p.is_file()])

dropdown = '''<li class="nav-item dropdown">
      <a class="dropdown-toggle" href="packages.html" id="packagesDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">Packages</a>
      <ul class="dropdown-menu" aria-labelledby="packagesDropdown">
        <li><h6 class="dropdown-header">Existing Packages</h6></li>
        <li><a class="dropdown-item" href="packages.html">Hajj Packages</a></li>
        <li><a class="dropdown-item" href="packages.html">Umrah Packages</a></li>
        <li><a class="dropdown-item" href="packages.html">Economy Package</a></li>
        <li><a class="dropdown-item" href="packages.html">Deluxe Package</a></li>
        <li><a class="dropdown-item" href="packages.html">VIP Package</a></li>
        <li><hr class="dropdown-divider"></li>
        <li><h6 class="dropdown-header">Hotels</h6></li>
        <li><a class="dropdown-item" href="hotel1.html">Swissotel Makkah</a></li>
        <li><a class="dropdown-item" href="hotel2.html">Pullman ZamZam Makkah</a></li>
        <li><a class="dropdown-item" href="hotel3.html">Hilton Suites Makkah</a></li>
        <li><a class="dropdown-item" href="hotel4.html">Makkah Clock Royal Tower</a></li>
        <li><hr class="dropdown-divider"></li>
        <li><h6 class="dropdown-header">Transport</h6></li>
        <li><a class="dropdown-item" href="taxi-service.html">Taxi Service</a></li>
        <li><a class="dropdown-item" href="ride-hailing.html">Private Car</a></li>
        <li><a class="dropdown-item" href="haram-shuttle.html">Bus Service</a></li>
        <li><a class="dropdown-item" href="makkah-metro.html">Metro</a></li>
        <li><a class="dropdown-item" href="haramain-train.html">Train</a></li>
        <li><a class="dropdown-item" href="airport-transfer.html">Airport Transfer</a></li>
      </ul>
    </li>'''

for path in files:
    text = path.read_text(encoding='utf-8')
    if 'dropdown-toggle' in text:
        continue

    menu_match = re.search(r'<ul[^>]*class="[^"]*nav-menu[^"]*"[^>]*>', text)
    if not menu_match:
        continue

    menu_start = menu_match.end()
    menu_end = text.find('</ul>', menu_start)
    if menu_end == -1:
        continue

    menu_block = text[menu_start:menu_end]
    if 'href="packages.html"' not in menu_block:
        continue

    new_menu_block, count = re.subn(r'<li><a href="packages\.html"(?: class="[^"]*")?>Packages</a></li>', dropdown, menu_block, count=1)
    if count == 0:
        continue

    text = text[:menu_start] + new_menu_block + text[menu_end:]
    if 'bootstrap@5.3.3/dist/css/bootstrap.min.css' not in text and 'bootstrap@5.3.2/dist/css/bootstrap.min.css' not in text:
        text = text.replace('<link rel="stylesheet" href="css/style.css">', '<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">\n<link rel="stylesheet" href="css/style.css">', 1)
    if 'bootstrap.bundle.min.js' not in text and '</body>' in text:
        text = text.replace('</body>', '<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>\n</body>', 1)

    path.write_text(text, encoding='utf-8')
    print(path.name)
