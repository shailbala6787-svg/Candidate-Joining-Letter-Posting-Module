import os
from openai import OpenAI
from typing import List, Dict
import json

class AIService:
    def __init__(self):
        self.api_key = os.getenv("OPENAI_API_KEY")
        self.client = OpenAI(api_key=self.api_key) if self.api_key else None

    async def map_fields(self, columns: List[str]) -> Dict[str, str]:
        """
        Maps user-provided columns to the required template fields.
        """
        required_fields = [
            "serial_no", "name", "father_husband_name", "gender", 
            "address", "district", "mobile", "designation", 
            "department", "date"
        ]
        
        if not self.client:
            # Basic fallback mapping based on keywords
            mapping = {}
            for col in columns:
                col_lower = col.lower()
                if "नाम" in col or "name" in col_lower: mapping["name"] = col
                if "अनुक्रमांक" in col or "serial" in col_lower or "roll" in col_lower: mapping["serial_no"] = col
                if "पिता" in col or "father" in col_lower: mapping["father_husband_name"] = col
                if "पता" in col or "address" in col_lower: mapping["address"] = col
                if "मोबाइल" in col or "mobile" in col_lower: mapping["mobile"] = col
                if "पद" in col or "designation" in col_lower: mapping["designation"] = col
                if "विभाग" in col or "department" in col_lower: mapping["department"] = col
                if "जिला" in col or "जनपद" in col or "district" in col_lower: mapping["district"] = col
                if "दिनांक" in col or "date" in col_lower: mapping["date"] = col
            return mapping

        prompt = f"""
        Map the following column headers to the required fields: {required_fields}.
        User Columns: {columns}
        Return a JSON object where keys are required fields and values are the matching user columns.
        """
        
        response = self.client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": prompt}],
            response_format={ "type": "json_object" }
        )
        return json.loads(response.choices[0].message.content)

    async def suggest_hindi_corrections(self, data: Dict) -> Dict:
        """
        Suggests corrections for Hindi names and addresses.
        """
        if not self.client:
            return data # No correction without AI

        prompt = f"""
        Correct and standardize the following Hindi details for a joining letter:
        {data}
        Return the corrected JSON.
        """
        # API call logic...
        return data # Placeholder
