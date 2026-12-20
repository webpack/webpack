## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,37|39,51|38,39|51,52]" attr[53,63|65,66|64,65|66,67]" attr[68,75|77,101|76,77|101,102]" open[21,103|22,26] open[103,110|104,109] text[110,111] close[111,119|113,118] attr[127,134|136,141|135,136|141,142]" attr[143,146|148,152|147,148|152,153]" open[119,154|120,126] close[154,163|156,162] end=163
```

## parses: tree

```
Document[0,163]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,163] name="head" name[16,20] content[21,163] startTag[15,21]
      childNodes[0]: Element[21,103] name="meta" selfClosing name[22,26] content[103,103] startTag[21,103]
        attributes[0]: Attribute[27,52] name="http-equiv" value="content-type" name[27,37] value[39,51]
        attributes[1]: Attribute[68,102] name="content" value="text/html; charset=utf-8" name[68,75] value[77,101]
      childNodes[1]: Element[103,119] name="title" name[104,109] content[110,111] startTag[103,110] endTag[111,119]
        childNodes: Text[110,111] value="t"
      childNodes[2]: Element[119,163] name="script" name[120,126] content[154,154] startTag[119,154] endTag[154,163]
        attributes[0]: Attribute[127,142] name="charset" value="utf-8" name[127,134] value[136,141]
        attributes[1]: Attribute[143,153] name="src" value="a.js" name[143,146] value[148,152]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta
    http-equiv="content-type"
    http-equiv="x"
    content="text/html; charset=utf-8"
  /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta http-equiv=content-type content="text/html; charset=utf-8"><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta http-equiv=content-type content="text/html; charset=utf-8"><title>t</title><script src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta http-equiv="content-type" http-equiv="x" content="text/html; charset=utf-8"><title>t</title><script charset="utf-8" src="a.js"></script>
```
