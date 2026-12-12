## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,16] close[16,24|18,23] open[24,32|25,31] text[32,35] close[35,44|37,43] close[44,50|46,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="svg" svg name[1,4] content[5,44] startTag[0,5] endTag[44,50]
        childNodes[0]: Element[5,24] name="style" svg name[6,11] content[12,16] startTag[5,12] endTag[16,24]
          childNodes: Text[12,16] value=".a{}"
        childNodes[1]: Element[24,44] name="script" svg name[25,31] content[32,35] startTag[24,32] endTag[35,44]
          childNodes: Text[32,35] value="x()"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><style>.a{}</style><script>x()</script></svg>
```
