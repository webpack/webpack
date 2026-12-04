## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] text[11,14] close[14,20|16,19] close[20,27|22,26] end=27
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="span" name[1,5] content[6,20] startTag[0,6] endTag[20,27]
        childNodes: Element[6,20] name="xmp" name[7,10] content[11,14] startTag[6,11] endTag[14,20]
          childNodes: Text[11,14] value="<&>"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<span><xmp><&></xmp></span>
```

## prints {"mode":"beautify"}: code

```
<span><xmp><&></xmp></span>
```
