## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] doctype[16,31|26,30|-1,-1|-1,-1] close[31,42|33,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,42] name="head" name[1,5] content[6,42] startTag[0,6]
      childNodes: Element[6,31] name="noscript" name[7,15] content[16,31] startTag[6,16]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[16,31]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<head><noscript><!DOCTYPE html></noscript></head>
```

## prints {"mode":"copy"}: code

```
<head><noscript><!DOCTYPE html></noscript>
```
