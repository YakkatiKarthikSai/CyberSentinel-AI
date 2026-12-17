import os
from dotenv import load_dotenv
from hindsight_client import Hindsight

load_dotenv()

client = Hindsight(
    base_url=os.getenv("https://api.hindsight.ai"),
    api_key=os.getenv("hsk_9503b277707e70f9cc89ab1fc67cb856_df351cf39fc01de8"),
)
BANK = os.getenv("HINDSIGHT_BANK_ID")

def remember(text):
    client.retain(bank_id=BANK, content=text)

def recall_history(user):
    result = client.recall(bank_id=BANK, query=f"Login history of user {user}")
    return [m.text for m in result.results]