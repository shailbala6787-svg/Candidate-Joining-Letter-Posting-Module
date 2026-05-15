import json
import os
from typing import List, Dict

class LocalDB:
    def __init__(self, db_file: str = "data.json"):
        self.db_file = db_file
        if not os.path.exists(self.db_file):
            with open(self.db_file, "w") as f:
                json.dump({"users": [], "letters": [], "settings": {}}, f)

    def _read(self) -> Dict:
        with open(self.db_file, "r") as f:
            return json.load(f)

    def _write(self, data: Dict):
        with open(self.db_file, "w") as f:
            json.dump(data, f, indent=4)

    def add_letter(self, letter_data: Dict):
        db = self._read()
        db["letters"].append(letter_data)
        self._write(db)

    def get_letters(self) -> List[Dict]:
        return self._read().get("letters", [])

    def save_settings(self, settings: Dict):
        db = self._read()
        db["settings"] = settings
        self._write(db)

    def get_settings(self) -> Dict:
        return self._read().get("settings", {})
