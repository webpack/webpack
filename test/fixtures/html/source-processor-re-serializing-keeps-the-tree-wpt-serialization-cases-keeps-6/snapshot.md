## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] text[13,16] close[16,24|18,23] close[24,31|26,30] end=31
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="span" name[1,5] content[6,24] startTag[0,6] endTag[24,31]
        childNodes: Element[6,24] name="style" name[7,12] content[13,16] startTag[6,13] endTag[16,24]
          childNodes: Text[13,16] value="<&>"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<span><style><&></style></span>
```

## prints {"mode":"beautify"}: code

```
<span><style><&></style></span>
```
