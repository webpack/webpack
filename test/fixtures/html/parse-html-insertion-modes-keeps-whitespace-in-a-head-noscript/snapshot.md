## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] text[16,17] close[17,28|19,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,28] name="head" name[1,5] content[6,28] startTag[0,6]
      childNodes: Element[6,17] name="noscript" name[7,15] content[16,17] startTag[6,16]
        childNodes: Text[16,17] value=" "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<head><noscript> </noscript></head>
```

## prints {"mode":"copy"}: code

```
<head><noscript> </noscript>
```
