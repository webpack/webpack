## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[20,25|27,47|26,27|47,48]" open[15,49|16,19] close[49,55|51,54] open[55,62|56,61] text[62,63] close[63,71|65,70] attr[79,86|88,93|87,88|93,94]" attr[95,98|100,104|99,100|104,105]" open[71,106|72,78] close[106,115|108,114] end=115
```

## parses: tree

```
Document[0,115]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,55] name="div" name[16,19] content[49,49] startTag[15,49] endTag[49,55]
        attributes: Attribute[20,48] name="title" value="<meta charset=utf-8>" name[20,25] value[27,47]
      childNodes[1]: Element[55,71] name="title" name[56,61] content[62,63] startTag[55,62] endTag[63,71]
        childNodes: Text[62,63] value="t"
      childNodes[2]: Element[71,115] name="script" name[72,78] content[106,106] startTag[71,106] endTag[106,115]
        attributes[0]: Attribute[79,94] name="charset" value="utf-8" name[79,86] value[88,93]
        attributes[1]: Attribute[95,105] name="src" value="a.js" name[95,98] value[100,104]
```

## prints {"mode":"beautify"}: code

```
<!doctype html><div title="<meta charset=utf-8>"></div><title>t</title><script
  charset="utf-8"
  src="a.js"
></script>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div title="<meta charset=utf-8>"></div><title>t</title><script charset=utf-8 src=a.js></script>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><div title="<meta charset=utf-8>"></div><title>t</title><script charset=utf-8 src=a.js></script>
```

## prints {"mode":"copy"}: code

```
<!doctype html><div title="<meta charset=utf-8>"></div><title>t</title><script charset="utf-8" src="a.js"></script>
```
