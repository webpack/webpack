## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[20,25|27,28|26,27|28,29]' attr[30,36|38,58|37,38|58,59]" open[15,60|16,19] open[60,67|61,66] text[67,68] close[68,76|70,75] attr[84,91|93,98|92,93|98,99]" attr[100,103|105,109|104,105|109,110]" open[76,111|77,83] close[111,120|113,119] end=120
```

## parses: tree

```
Document[0,120]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,120] name="div" name[16,19] content[60,120] startTag[15,60]
        attributes[0]: Attribute[20,29] name="title" value="x" name[20,25] value[27,28]
        attributes[1]: Attribute[30,59] name="data-a" value="<meta charset=utf-8>" name[30,36] value[38,58]
        childNodes[0]: Element[60,76] name="title" name[61,66] content[67,68] startTag[60,67] endTag[68,76]
          childNodes: Text[67,68] value="t"
        childNodes[1]: Element[76,120] name="script" name[77,83] content[111,111] startTag[76,111] endTag[111,120]
          attributes[0]: Attribute[84,99] name="charset" value="utf-8" name[84,91] value[93,98]
          attributes[1]: Attribute[100,110] name="src" value="a.js" name[100,103] value[105,109]
```

## parses: errors

```
warning[120,120]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><div title="x" data-a="<meta charset=utf-8>"
  ><title>t</title
  ><script charset="utf-8" src="a.js"></script></div
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div title=x data-a="<meta charset=utf-8>"><title>t</title><script charset=utf-8 src=a.js></script></div>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><div title=x data-a="<meta charset=utf-8>"><title>t</title><script charset=utf-8 src=a.js></script></div>
```

## prints {"mode":"copy"}: code

```
<!doctype html><div title='x' data-a="<meta charset=utf-8>"><title>t</title><script charset="utf-8" src="a.js"></script>
```
