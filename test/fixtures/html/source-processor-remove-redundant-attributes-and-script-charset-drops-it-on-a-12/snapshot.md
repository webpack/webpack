## tokenizes: tokens

```
text[0,1] doctype[1,16|11,15|-1,-1|-1,-1] open[16,23|17,22] text[23,24] close[24,32|26,31] attr[40,47|49,54|48,49|54,55]" attr[56,59|61,65|60,61|65,66]" open[32,67|33,39] close[67,76|69,75] end=76
```

## parses: tree

```
Document[0,76]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="﻿"
      childNodes[1]: Element[16,32] name="title" name[17,22] content[23,24] startTag[16,23] endTag[24,32]
        childNodes: Text[23,24] value="t"
      childNodes[2]: Element[32,76] name="script" name[33,39] content[67,67] startTag[32,67] endTag[67,76]
        attributes[0]: Attribute[40,55] name="charset" value="utf-8" name[40,47] value[49,54]
        attributes[1]: Attribute[56,66] name="src" value="a.js" name[56,59] value[61,65]
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,16]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
﻿<!doctype html><title>t</title><script charset="utf-8" src="a.js"></script>
```

## prints {"mode":"minify"}: code

```
﻿<!doctype html><title>t</title><script charset=utf-8 src=a.js></script>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
﻿<!doctype html><title>t</title><script src=a.js></script>
```
