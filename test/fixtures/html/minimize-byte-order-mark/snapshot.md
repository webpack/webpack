## tokenizes: tokens

```
text[0,1] doctype[1,16|11,15|-1,-1|-1,-1] text[16,17] open[17,23|18,22] text[23,24] open[24,30|25,29] open[30,37|31,36] text[37,52] close[52,60|54,59] close[60,67|62,66] text[67,68] open[68,74|69,73] open[74,77|75,76] text[77,81] close[81,85|83,84] close[85,92|87,91] text[92,93] close[93,100|95,99] text[100,101] end=101
```

## parses: tree

```
Document[0,101]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,24] value="﻿\n\n"
      childNodes[1]: Element[30,60] name="title" name[31,36] content[37,52] startTag[30,37] endTag[52,60]
        childNodes: Text[37,52] value="byte order mark"
      childNodes[2]: Text[67,68] value="\n"
      childNodes[3]: Element[74,85] name="p" name[75,76] content[77,81] startTag[74,77] endTag[81,85]
        childNodes: Text[77,81] value="text"
      childNodes[4]: Text[92,101] value="\n\n"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,16]:unexpected-doctype warning[17,23]:non-html-root warning[24,30]:unexpected-start-tag-ignored warning[60,67]:unexpected-end-tag warning[68,74]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
﻿<!doctype html><html>
<head><title>byte order mark</title></head>
<body><p>text</p></body>
</html>

```

## prints {"mode":"minify"}: code

```
﻿<!doctype html><head><title>byte order mark</title></head><body><p>text</p>

</body></html>
```

## prints {"mode":"copy"}: code

```
﻿<!DOCTYPE html>
<html>
<head><title>byte order mark</title></head>
<body><p>text</p></body>
</html>

```
