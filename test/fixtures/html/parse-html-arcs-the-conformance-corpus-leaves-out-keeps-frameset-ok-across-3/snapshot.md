## tokenizes: tokens

```
open[0,5|1,4] text[5,6] close[6,12|8,11] open[12,22|13,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="svg" svg name[1,4] content[5,6] startTag[0,5] endTag[6,12]
        childNodes: Text[5,6] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[12,22]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg>x</svg>
```

## prints {"mode":"copy"}: code

```
<svg>x</svg><frameset>
```
