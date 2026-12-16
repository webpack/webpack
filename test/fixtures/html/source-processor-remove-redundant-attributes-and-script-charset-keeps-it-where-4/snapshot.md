## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,31|33,34|32,33|34,35]" attr[36,43|45,58|44,45|58,59]" open[21,60|22,26] open[60,67|61,66] text[67,68] close[68,76|70,75] attr[84,91|93,98|92,93|98,99]" attr[100,103|105,109|104,105|109,110]" open[76,111|77,83] close[111,120|113,119] end=120
```

## parses: tree

```
Document[0,120]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,120] name="head" name[16,20] content[21,120] startTag[15,21]
      childNodes[0]: Element[21,60] name="meta" selfClosing name[22,26] content[60,60] startTag[21,60]
        attributes[0]: Attribute[27,35] name="name" value="x" name[27,31] value[33,34]
        attributes[1]: Attribute[36,59] name="content" value="charset=utf-8" name[36,43] value[45,58]
      childNodes[1]: Element[60,76] name="title" name[61,66] content[67,68] startTag[60,67] endTag[68,76]
        childNodes: Text[67,68] value="t"
      childNodes[2]: Element[76,120] name="script" name[77,83] content[111,111] startTag[76,111] endTag[111,120]
        attributes[0]: Attribute[84,99] name="charset" value="utf-8" name[84,91] value[93,98]
        attributes[1]: Attribute[100,110] name="src" value="a.js" name[100,103] value[105,109]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta name="x" content="charset=utf-8" /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta name=x content="charset=utf-8"><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta name=x content="charset=utf-8"><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta name="x" content="charset=utf-8"><title>t</title><script charset="utf-8" src="a.js"></script>
```
