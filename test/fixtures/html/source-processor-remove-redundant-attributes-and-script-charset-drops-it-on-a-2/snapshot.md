## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,34|35,39] open[21,40|22,26] open[40,47|41,46] text[47,48] close[48,56|50,55] attr[64,71|73,78|72,73|78,79]" attr[80,83|85,89|84,85|89,90]" open[56,91|57,63] close[91,100|93,99] end=100
```

## parses: tree

```
Document[0,100]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,100] name="head" name[16,20] content[21,100] startTag[15,21]
      childNodes[0]: Element[21,40] name="meta" selfClosing name[22,26] content[40,40] startTag[21,40]
        attributes: Attribute[27,39] name="charset" value="UTF8" name[27,34] value[35,39]
      childNodes[1]: Element[40,56] name="title" name[41,46] content[47,48] startTag[40,47] endTag[48,56]
        childNodes: Text[47,48] value="t"
      childNodes[2]: Element[56,100] name="script" name[57,63] content[91,91] startTag[56,91] endTag[91,100]
        attributes[0]: Attribute[64,79] name="charset" value="utf-8" name[64,71] value[73,78]
        attributes[1]: Attribute[80,90] name="src" value="a.js" name[80,83] value[85,89]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta charset="UTF8" /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=UTF8><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta charset=UTF8><title>t</title><script src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta charset=UTF8><title>t</title><script charset="utf-8" src="a.js"></script>
```
