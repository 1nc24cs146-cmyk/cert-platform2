import urllib.request
import urllib.parse
import json

def get_answer(query):
    try:
        # Search for title
        search_url = "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" + urllib.parse.quote(query) + "&utf8=&format=json"
        req = urllib.request.Request(search_url, headers={'User-Agent': 'Mozilla/5.0'})
        response = urllib.request.urlopen(req)
        data = json.loads(response.read().decode('utf-8'))
        
        if not data['query']['search']:
            return "I couldn't find an answer to that. Could you rephrase?"
            
        title = data['query']['search'][0]['title']
        
        # Get extract
        extract_url = "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&titles=" + urllib.parse.quote(title) + "&format=json"
        req = urllib.request.Request(extract_url, headers={'User-Agent': 'Mozilla/5.0'})
        response = urllib.request.urlopen(req)
        data = json.loads(response.read().decode('utf-8'))
        
        pages = data['query']['pages']
        page = list(pages.values())[0]
        extract = page.get('extract', "No summary available.")
        
        # Limit to first 2 sentences
        sentences = extract.split('. ')
        summary = '. '.join(sentences[:2])
        if not summary.endswith('.'):
            summary += '.'
        return summary
    except Exception as e:
        return str(e)

print(get_answer("What is polymorphism in object oriented programming?"))
