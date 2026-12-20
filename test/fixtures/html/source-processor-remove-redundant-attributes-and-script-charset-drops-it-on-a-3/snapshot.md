## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,37|39,51|38,39|51,52]" attr[53,60|62,86|61,62|86,87]" open[21,88|22,26] open[88,95|89,94] text[95,96] close[96,104|98,103] attr[112,119|121,126|120,121|126,127]" attr[128,131|133,137|132,133|137,138]" open[104,139|105,111] close[139,148|141,147] end=148
```

## parses: tree

```
Document[0,148]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,148] name="head" name[16,20] content[21,148] startTag[15,21]
      childNodes[0]: Element[21,88] name="meta" selfClosing name[22,26] content[88,88] startTag[21,88]
        attributes[0]: Attribute[27,52] name="http-equiv" value="Content-Type" name[27,37] value[39,51]
        attributes[1]: Attribute[53,87] name="content" value="text/html; charset=utf-8" name[53,60] value[62,86]
      childNodes[1]: Element[88,104] name="title" name[89,94] content[95,96] startTag[88,95] endTag[96,104]
        childNodes: Text[95,96] value="t"
      childNodes[2]: Element[104,148] name="script" name[105,111] content[139,139] startTag[104,139] endTag[139,148]
        attributes[0]: Attribute[112,127] name="charset" value="utf-8" name[112,119] value[121,126]
        attributes[1]: Attribute[128,138] name="src" value="a.js" name[128,131] value[133,137]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta
    http-equiv="Content-Type"
    content="text/html; charset=utf-8"
  /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta http-equiv=Content-Type content="text/html; charset=utf-8"><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta http-equiv=Content-Type content="text/html; charset=utf-8"><title>t</title><script src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"><title>t</title><script charset="utf-8" src="a.js"></script>
```
