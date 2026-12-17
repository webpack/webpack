## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,37|39,46|38,39|46,47]" attr[48,55|57,73|56,57|73,74]" open[21,75|22,26] open[75,82|76,81] text[82,83] close[83,91|85,90] attr[99,106|108,113|107,108|113,114]" attr[115,118|120,124|119,120|124,125]" open[91,126|92,98] close[126,135|128,134] end=135
```

## parses: tree

```
Document[0,135]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,135] name="head" name[16,20] content[21,135] startTag[15,21]
      childNodes[0]: Element[21,75] name="meta" selfClosing name[22,26] content[75,75] startTag[21,75]
        attributes[0]: Attribute[27,47] name="http-equiv" value="refresh" name[27,37] value[39,46]
        attributes[1]: Attribute[48,74] name="content" value="0; charset=utf-8" name[48,55] value[57,73]
      childNodes[1]: Element[75,91] name="title" name[76,81] content[82,83] startTag[75,82] endTag[83,91]
        childNodes: Text[82,83] value="t"
      childNodes[2]: Element[91,135] name="script" name[92,98] content[126,126] startTag[91,126] endTag[126,135]
        attributes[0]: Attribute[99,114] name="charset" value="utf-8" name[99,106] value[108,113]
        attributes[1]: Attribute[115,125] name="src" value="a.js" name[115,118] value[120,124]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta http-equiv="refresh" content="0; charset=utf-8" /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta http-equiv=refresh content="0; charset=utf-8"><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta http-equiv=refresh content="0; charset=utf-8"><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta http-equiv="refresh" content="0; charset=utf-8"><title>t</title><script charset="utf-8" src="a.js"></script>
```
