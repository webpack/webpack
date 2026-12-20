## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,37] close[37,45|39,44] close[45,51|47,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="svg" svg name[1,4] content[5,45] startTag[0,5] endTag[45,51]
        childNodes: Element[5,45] name="style" svg name[6,11] content[12,37] startTag[5,12] endTag[37,45]
          childNodes: Text[12,37] value="{{live}} {{literal}}"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><style>{{live}} &#123;{literal}}</style></svg>
```
