#!/usr/bin/env python3
import os
import json
import sys
import urllib.request
import urllib.parse
import ssl

# Disable SSL verification to prevent certificate errors on Windows
try:
    ssl_context = ssl._create_unverified_context()
except:
    ssl_context = None

def get_form_data():
    try:
        # Check GET first (more reliable on local Windows servers)
        query_string = os.environ.get("QUERY_STRING", "")
        if query_string:
            params = urllib.parse.parse_qs(query_string)
            if params.get("query"):
                return {"query": params["query"][0]}
        
        # Check POST
        method = os.environ.get("REQUEST_METHOD", "GET")
        if method == "POST":
            content_length = int(os.environ.get('CONTENT_LENGTH', 0))
            if content_length > 0:
                raw_body = sys.stdin.buffer.read(content_length)
                body = raw_body.decode('utf-8', errors='replace')
                params = urllib.parse.parse_qs(body)
                return {k: v[0] for k, v in params.items()}
    except Exception as e:
        return {"error": str(e)}
    return {}

def get_gemini_response(query):
    # Try to load API Key
    key_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "api_keys.json")
    api_key = ""
    if os.path.exists(key_path):
        try:
            with open(key_path, "r") as f:
                keys = json.load(f)
                api_key = keys.get("GEMINI_API_KEY", "")
        except: pass

    if not api_key:
        return None # No key, fall back to Web Bridge

    try:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={api_key}"
        payload = {
            "contents": [{
                "parts": [{
                    "text": f"You are CertEngine Gemini AI, a professional engineering certification assistant. Help the student with: {query}"
                }]
            }]
        }
        req = urllib.request.Request(url, method="POST", headers={'Content-Type': 'application/json'})
        with urllib.request.urlopen(req, data=json.dumps(payload).encode('utf-8'), timeout=10, context=ssl_context) as response:
            data = json.loads(response.read().decode('utf-8'))
            return data['candidates'][0]['content']['parts'][0]['text']
    except Exception as e:
        return f"Gemini API Error: {str(e)}"

def get_web_answer(query):
    # Neural Web Bridge Fallback
    results = []
    try:
        ddg_url = f"https://api.duckduckgo.com/?q={urllib.parse.quote(query)}&format=json&no_html=1"
        req = urllib.request.Request(ddg_url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=5, context=ssl_context) as response:
            data = json.loads(response.read().decode('utf-8'))
            if data.get('AbstractText'): results.append(data['AbstractText'])
    except: pass

    try:
        search_url = "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" + urllib.parse.quote(query) + "&utf8=&format=json"
        req = urllib.request.Request(search_url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=5, context=ssl_context) as response:
            data = json.loads(response.read().decode('utf-8'))
            if data['query']['search']:
                title = data['query']['search'][0]['title']
                extract_url = f"https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&titles={urllib.parse.quote(title)}&format=json"
                with urllib.request.urlopen(extract_url, timeout=5, context=ssl_context) as res_ex:
                    data_ex = json.loads(res_ex.read().decode('utf-8'))
                    pages = data_ex['query']['pages']
                    pid = list(pages.keys())[0]
                    results.append(pages[pid].get('extract'))
    except: pass
    
    return " ".join(results) if results else None

def main():
    print("Content-Type: application/json\n")
    
    try:
        form_data = get_form_data()
        query = form_data.get("query", "").strip()
        
        if not query:
            print(json.dumps({"answer": "I am CertEngine Gemini AI. How can I assist you with your studies today?"}))
            return

        # Local Knowledge Base
        local_kb = {
            "python": "Python is a high-level language. Our portal covers 5 modules from basics to advanced OOP.",
            "java": "Java is enterprise-ready. We cover JVM architecture and multi-threading.",
            "c": "C is the foundation of system programming. We cover memory management and pointers.",
            "nitin": "NITIN KUMAR is the Lead Architect and Full Stack Engineer who built this platform."
        }

        for key, value in local_kb.items():
            if key in query.lower():
                print(json.dumps({"answer": value}))
                return

        # 1. Try Direct Gemini API
        gemini_result = get_gemini_response(query)
        if gemini_result:
            print(json.dumps({"answer": gemini_result}))
            return

        # 2. Fallback to Neural Web Bridge
        answer = get_web_answer(query)
        if answer:
            if len(answer) > 900: answer = answer[:900] + "..."
            print(json.dumps({"answer": f"Neural Bridge Response: {answer}"}))
        else:
            print(json.dumps({"answer": f"I couldn't find a specific answer for '{query}' across my global network. Try asking about programming!"}))

    except Exception as e:
        print(json.dumps({"answer": f"Critical AI Error: {str(e)}"}))

if __name__ == "__main__":
    main()
