## tokenizes: tokens

```
open[0,5|1,4] open[5,20|6,19] open[20,27|21,26] text[27,28] close[28,36|30,35] close[36,52|38,51] close[52,58|54,57] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,58] name="svg" svg name[1,4] content[5,52] startTag[0,5] endTag[52,58]
        childNodes: Element[5,52] name="foreignObject" svg name[6,19] content[20,52] startTag[5,20]
          childNodes[0]: Text[27,28] value="x"
          childNodes[1]: Element[20,36] name="table" name[21,26] content[27,28] startTag[20,27] endTag[28,36]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[27,28]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<svg><foreignObject>x<table></table></foreignObject></svg>
```

## prints {"mode":"copy"}: code

```
<svg><foreignObject><table>x</table></foreignObject></svg>
```
