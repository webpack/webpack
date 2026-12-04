## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] open[11,26|12,25] close[26,33|28,32] open[33,39|34,38] text[39,40] end=40
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="form" name[1,5] content[6,40] startTag[0,6]
        childNodes: Element[6,40] name="svg" svg name[7,10] content[11,40] startTag[6,11]
          childNodes: Element[11,40] name="foreignObject" svg name[12,25] content[26,40] startTag[11,26]
            childNodes: Element[33,40] name="form" name[34,38] content[39,40] startTag[33,39]
              childNodes: Text[39,40] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[26,33]:unexpected-end-tag warning[26,33]:unexpected-end-tag warning[40,40]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<form><svg><foreignObject></form><form>x</form></foreignObject></svg></form>
```

## prints {"mode":"beautify"}: code

```
<form><svg><foreignObject></form><form>x</form></foreignObject></svg></form>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="form" name[1,5] content[6,40] startTag[0,6]
        childNodes: Element[6,40] name="svg" svg name[7,10] content[11,40] startTag[6,11]
          childNodes: Element[11,40] name="foreignObject" svg name[12,25] content[26,40] startTag[11,26]
            childNodes: Element[33,40] name="form" name[34,38] content[39,40] startTag[33,39]
              childNodes: Text[39,40] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[26,33]:unexpected-end-tag warning[26,33]:unexpected-end-tag warning[40,40]:expected-closing-tag-but-got-eof
```
