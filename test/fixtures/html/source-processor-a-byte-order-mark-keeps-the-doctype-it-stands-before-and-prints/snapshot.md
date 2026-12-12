## tokenizes: tokens

```
text[0,1] doctype[1,16|11,15|-1,-1|-1,-1] open[16,23|17,22] text[23,24] close[24,32|26,31] open[32,35|33,34] text[35,36] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="﻿"
      childNodes[1]: Element[16,32] name="title" name[17,22] content[23,24] startTag[16,23] endTag[24,32]
        childNodes: Text[23,24] value="t"
      childNodes[2]: Element[32,36] name="p" name[33,34] content[35,36] startTag[32,35]
        childNodes: Text[35,36] value="x"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[1,16]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
﻿<!DOCTYPE html><title>t</title><p>x</p>
```

## prints {"mode":"minify"}: code

```
﻿<!doctype html><title>t</title><p>x
```

## prints {"visit":true}: visits

```
Document[0,36] Doctype(html)[1,16] /Doctype Element(html)[0,0] Element(head)[0,0] Element(title)[16,32] Text[23,24] /Text /Element /Element Element(body)[0,0] Element(p)[32,36] Text[35,36] /Text /Element /Element /Element /Document
```

## prints {"mode":"copy"}: code

```
﻿<!DOCTYPE html><title>t</title><p>x
```
