## tokenizes: tokens

```
open[0,8|1,7] open[8,11|9,10] text[11,12] close[12,16|14,15] close[16,25|18,24] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="canvas" name[1,7] content[8,16] startTag[0,8] endTag[16,25]
        childNodes: Element[8,16] name="p" name[9,10] content[11,12] startTag[8,11] endTag[12,16]
          childNodes: Text[11,12] value="x"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<canvas><p>x</p></canvas>
```
