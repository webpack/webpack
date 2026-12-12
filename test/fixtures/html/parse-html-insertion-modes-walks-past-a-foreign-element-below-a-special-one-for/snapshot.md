## tokenizes: tokens

```
open[0,5|1,4] open[5,20|6,19] open[20,24|21,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="svg" svg name[1,4] content[5,24] startTag[0,5]
        childNodes: Element[5,24] name="foreignObject" svg name[6,19] content[20,24] startTag[5,20]
          childNodes: Element[20,24] name="dd" name[21,23] content[24,24] startTag[20,24]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<svg><foreignObject><dd></dd></foreignObject></svg>
```

## prints {"mode":"copy"}: code

```
<svg><foreignObject><dd>
```
