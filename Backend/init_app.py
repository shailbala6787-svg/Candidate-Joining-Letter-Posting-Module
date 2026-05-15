import os

def initialize_static_files():
    import pandas as pd
    base_dir = os.path.dirname(os.path.abspath(__file__))
    static_dir = os.path.join(base_dir, "static")
    if not os.path.exists(static_dir):
        os.makedirs(static_dir)
        
    sample_path = os.path.join(static_dir, "sample_template.xlsx")
    
    # Create sample data
    data = {
        "Roll No": ["RL001", "RL002", "RL003"],
        "Name": ["John Doe", "Jane Smith", "Ram Kumar"],
        "Father Name": ["S. Doe", "M. Smith", "K. Kumar"],
        "Address": ["123 St, NY", "456 Ln, CA", "789 Rd, Delhi"],
        "District": ["New York", "California", "Delhi"],
        "Date": ["15/05/2026", "16/05/2026", "17/05/2026"]
    }
    
    df = pd.DataFrame(data)
    df.to_excel(sample_path, index=False, engine='openpyxl')
    print(f"Static sample file initialized at: {sample_path}")

if __name__ == "__main__":
    initialize_static_files()
