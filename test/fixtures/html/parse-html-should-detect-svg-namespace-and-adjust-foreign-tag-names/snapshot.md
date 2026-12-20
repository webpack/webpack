## tokenizes: tokens

```
open[0,5|1,4] open[5,21|6,20] close[21,38|23,37] close[38,44|40,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="svg" svg name[1,4] content[5,38] startTag[0,5] endTag[38,44]
        childNodes: Element[5,38] name="linearGradient" svg name[6,20] content[21,38] startTag[5,21]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><lineargradient></lineargradient></svg>
```
