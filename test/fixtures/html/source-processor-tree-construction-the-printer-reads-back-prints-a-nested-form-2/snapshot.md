## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] open[11,26|12,25] close[26,33|28,32] open[33,39|34,38] text[39,40] close[40,47|42,46] close[47,63|49,62] close[63,69|65,68] close[69,76|71,75] end=76
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,76] name="form" name[1,5] content[6,69] startTag[0,6] endTag[69,76]
        childNodes: Element[6,69] name="svg" svg name[7,10] content[11,63] startTag[6,11] endTag[63,69]
          childNodes: Element[11,63] name="foreignObject" svg name[12,25] content[26,63] startTag[11,26]
            childNodes: Element[33,39] name="form" name[34,38] content[39,39] startTag[33,39]
              childNodes: Text[39,40] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[26,33]:unexpected-end-tag warning[26,33]:unexpected-end-tag warning[69,76]:unexpected-end-tag warning[76,76]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<form><svg><foreignObject></form><form>x</form></foreignObject></svg></form>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,76] name="form" name[1,5] content[6,69] startTag[0,6] endTag[69,76]
        childNodes: Element[6,69] name="svg" svg name[7,10] content[11,63] startTag[6,11] endTag[63,69]
          childNodes: Element[11,63] name="foreignObject" svg name[12,25] content[26,63] startTag[11,26]
            childNodes: Element[33,39] name="form" name[34,38] content[39,39] startTag[33,39]
              childNodes: Text[39,40] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[26,33]:unexpected-end-tag warning[26,33]:unexpected-end-tag warning[69,76]:unexpected-end-tag warning[76,76]:expected-closing-tag-but-got-eof
```
