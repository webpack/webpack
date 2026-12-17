## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,37|39,51|38,39|51,52]' attr[53,60|62,86|61,62|86,87]' attr[88,95|97,98|96,97|98,99]' open[21,100|22,26] open[100,107|101,106] text[107,108] close[108,116|110,115] attr[124,131|133,138|132,133|138,139]" attr[140,143|145,149|144,145|149,150]" open[116,151|117,123] close[151,160|153,159] end=160
```

## parses: tree

```
Document[0,160]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,160] name="head" name[16,20] content[21,160] startTag[15,21]
      childNodes[0]: Element[21,100] name="meta" selfClosing name[22,26] content[100,100] startTag[21,100]
        attributes[0]: Attribute[27,52] name="http-equiv" value="Content-Type" name[27,37] value[39,51]
        attributes[1]: Attribute[53,87] name="content" value="text/html; charset=utf-8" name[53,60] value[62,86]
      childNodes[1]: Element[100,116] name="title" name[101,106] content[107,108] startTag[100,107] endTag[108,116]
        childNodes: Text[107,108] value="t"
      childNodes[2]: Element[116,160] name="script" name[117,123] content[151,151] startTag[116,151] endTag[151,160]
        attributes[0]: Attribute[124,139] name="charset" value="utf-8" name[124,131] value[133,138]
        attributes[1]: Attribute[140,150] name="src" value="a.js" name[140,143] value[145,149]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta
    http-equiv="Content-Type"
    content="text/html; charset=utf-8"
    content="x"
  /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta http-equiv=Content-Type content='text/html; charset=utf-8'><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta http-equiv=Content-Type content='text/html; charset=utf-8'><title>t</title><script src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta http-equiv='Content-Type' content='text/html; charset=utf-8' content='x'><title>t</title><script charset="utf-8" src="a.js"></script>
```
