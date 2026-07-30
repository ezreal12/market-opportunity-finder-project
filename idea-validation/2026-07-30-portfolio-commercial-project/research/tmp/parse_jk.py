import re, sys, json

def parse(html):
    results = {}
    # iterate over occurrences of GI_Read/<num> that are inside a Title-component anchor
    for m in re.finditer(r'GI_Read/(\d+)[^"]*"[^>]*data-sentry-component="Title"[^>]*>(?:<span[^>]*>)?([^<]+)', html):
        gino, title = m.group(1), m.group(2).strip()
        if gino not in results:
            results[gino] = {"title": title, "company": ""}
    # now find company: within a window after the first occurrence of gino
    for gino in results:
        idx = html.find('GI_Read/'+gino)
        if idx == -1:
            continue
        window = html[idx:idx+1500]
        m2 = re.search(r'text-typo-b2-16">([^<]+)</span>', window)
        if m2:
            results[gino]["company"] = m2.group(1).strip()
    return results

if __name__ == "__main__":
    fname = sys.argv[1]
    html = open(fname, encoding='utf-8', errors='ignore').read()
    res = parse(html)
    print(json.dumps(res, ensure_ascii=False, indent=1))
