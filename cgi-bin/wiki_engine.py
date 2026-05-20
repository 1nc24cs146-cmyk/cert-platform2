import sys
import urllib.request
import urllib.parse
import json

def get_answer(query):
    try:
        search_url = "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" + urllib.parse.quote(query) + "&utf8=&format=json"
        req = urllib.request.Request(search_url, headers={'User-Agent': 'Mozilla/5.0'})
        response = urllib.request.urlopen(req)
        data = json.loads(response.read().decode('utf-8'))
        
        if not data['query']['search']:
            return "I couldn't find an answer to that. Could you rephrase?"
            
        title = data['query']['search'][0]['title']
        
        extract_url = "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&titles=" + urllib.parse.quote(title) + "&format=json"
        req = urllib.request.Request(extract_url, headers={'User-Agent': 'Mozilla/5.0'})
        response = urllib.request.urlopen(req)
        data = json.loads(response.read().decode('utf-8'))
        
        pages = data['query']['pages']
        page = list(pages.values())[0]
        extract = page.get('extract', "No summary available.")
        
        # Clean up newlines and limit to first 2-3 sentences
        extract = extract.replace('\n', ' ').strip()
        sentences = extract.split('. ')
        summary = '. '.join(sentences[:3])
        if not summary.endswith('.') and not summary.endswith('?'):
            summary += '.'
            
        # Escape quotes for JSON safely
        summary = summary.replace('"', '\\"').replace('\r', '').replace('\n', '')
        return summary
    except Exception as e:
        return "Sorry, I am having trouble connecting to my knowledge base right now."

if __name__ == "__main__":
    if len(sys.argv) > 1:
        query = sys.argv[1]
        print(get_answer(query))
    else:
        print("Please ask a question.")
