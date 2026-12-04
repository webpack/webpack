## tokenizes: tokens

```
open[0,5|1,4] open[5,20|6,19] open[20,23|21,22] text[23,24] close[24,28|26,27] text[28,29] close[29,45|31,44] close[45,51|47,50] end=51
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="svg" svg name[1,4] content[5,45] startTag[0,5] endTag[45,51]
        childNodes: Element[5,45] name="foreignObject" svg name[6,19] content[20,45] startTag[5,20]
          childNodes[0]: Element[20,28] name="p" name[21,22] content[23,24] startTag[20,23] endTag[24,28]
            childNodes: Text[23,24] value="x"
          childNodes[1]: Text[28,29] value=" "
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<svg><foreignObject><p>x</p> </foreignObject></svg>
```

## prints {"mode":"beautify"}: code

```
<svg><foreignObject><p>x</p> </foreignObject></svg>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="svg" svg name[1,4] content[5,45] startTag[0,5] endTag[45,51]
        childNodes: Element[5,45] name="foreignObject" svg name[6,19] content[20,45] startTag[5,20]
          childNodes[0]: Element[20,28] name="p" name[21,22] content[23,24] startTag[20,23] endTag[24,28]
            childNodes: Text[23,24] value="x"
          childNodes[1]: Text[28,29] value=" "
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```
