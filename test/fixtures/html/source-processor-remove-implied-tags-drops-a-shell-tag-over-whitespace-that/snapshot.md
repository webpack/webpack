## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] text[12,13] open[13,20|14,19] text[20,21] close[21,29|23,28] text[29,30] close[30,37|32,36] open[37,43|38,42] text[43,44] close[44,51|46,50] close[51,58|53,57] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,58] name="html" name[1,5] content[6,51] startTag[0,6] endTag[51,58]
    childNodes[0]: Element[6,30] name="head" name[7,11] content[12,30] startTag[6,12]
      childNodes[0]: Text[12,13] value="\n"
      childNodes[1]: Element[13,29] name="title" name[14,19] content[20,21] startTag[13,20] endTag[21,29]
        childNodes: Text[20,21] value="t"
      childNodes[2]: Text[29,30] value="\n"
    childNodes[1]: Element[37,58] name="body" name[38,42] content[43,58] startTag[37,43]
      childNodes: Text[43,44] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><head>
<title>t</title>
</head><body>x</body></html>
```

## prints {"mode":"minify"}: code

```
<head><title>t</title></head><body>x</body></html>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<title>t</title>x
```
