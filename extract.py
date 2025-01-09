import json

def extract_structure(json_obj):
    if isinstance(json_obj, dict):
        return {key: extract_structure(value) for key, value in json_obj.items()}
    elif isinstance(json_obj, list):
        return [None]  # Replace lists with a single placeholder
    else:
        return None  # Replace with any placeholder for values if needed.

# File reader and processing
def process_json_file(file_path):
    try:
        with open(file_path, 'r') as file:
            json_data = json.load(file)  # Read JSON file
        json_structure = extract_structure(json_data)  # Extract structure
        print(json.dumps(json_structure, indent=4))  # Print structure
    except Exception as e:
        print(f"An error occurred: {e}")

# Example usage
file_path = "metadata.json"  # Replace with your file path
process_json_file(file_path)
