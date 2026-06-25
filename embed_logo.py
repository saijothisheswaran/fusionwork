import base64
import pathlib

root = pathlib.Path(__file__).resolve().parent
index_path = root / "index.html"
logo_path = root / "logo_fw.jpeg"

logo_bytes = logo_path.read_bytes()
logo_data = "data:image/jpeg;base64," + base64.b64encode(logo_bytes).decode("ascii")

html = index_path.read_text(encoding="utf-8")
updated = html.replace('src="logo.jpeg"', f'src="{logo_data}"')
index_path.write_text(updated, encoding="utf-8")
print("embedded")
