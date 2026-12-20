## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,66] close[66,74|68,73] close[74,80|76,79] text[80,81] end=81
```

## parses: tree

```
Document[0,81]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,80] name="svg" svg name[1,4] content[5,74] startTag[0,5] endTag[74,80]
        childNodes: Element[5,74] name="style" svg name[6,11] content[12,66] startTag[5,12] endTag[66,74]
          childNodes: Text[12,66] value="/*{{old}}*/.a{content:\"{{value}}\"}"
      childNodes[1]: Text[80,81] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><style>/*&#123;&#123;old&#125;&#125;*/.a{content:"{{value}}"}</style></svg>

```
