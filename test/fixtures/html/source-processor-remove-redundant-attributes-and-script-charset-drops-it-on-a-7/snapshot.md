## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,37|39,51|38,39|51,52]" attr[53,60|62,71|61,62|71,72]" open[21,73|22,26] attr[79,86|88,93|87,88|93,94]" open[73,95|74,78] open[95,102|96,101] text[102,103] close[103,111|105,110] attr[119,126|128,133|127,128|133,134]" attr[135,138|140,144|139,140|144,145]" open[111,146|112,118] close[146,155|148,154] end=155
```

## parses: tree

```
Document[0,155]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,155] name="head" name[16,20] content[21,155] startTag[15,21]
      childNodes[0]: Element[21,73] name="meta" selfClosing name[22,26] content[73,73] startTag[21,73]
        attributes[0]: Attribute[27,52] name="http-equiv" value="content-type" name[27,37] value[39,51]
        attributes[1]: Attribute[53,72] name="content" value="text/html" name[53,60] value[62,71]
      childNodes[1]: Element[73,95] name="meta" selfClosing name[74,78] content[95,95] startTag[73,95]
        attributes: Attribute[79,94] name="charset" value="utf-8" name[79,86] value[88,93]
      childNodes[2]: Element[95,111] name="title" name[96,101] content[102,103] startTag[95,102] endTag[103,111]
        childNodes: Text[102,103] value="t"
      childNodes[3]: Element[111,155] name="script" name[112,118] content[146,146] startTag[111,146] endTag[146,155]
        attributes[0]: Attribute[119,134] name="charset" value="utf-8" name[119,126] value[128,133]
        attributes[1]: Attribute[135,145] name="src" value="a.js" name[135,138] value[140,144]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta http-equiv="content-type" content="text/html" /><meta
    charset="utf-8"
  /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta http-equiv=content-type content=text/html><meta charset=utf-8><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta http-equiv=content-type content=text/html><meta charset=utf-8><title>t</title><script src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta http-equiv="content-type" content="text/html"><meta charset="utf-8"><title>t</title><script charset="utf-8" src="a.js"></script>
```
