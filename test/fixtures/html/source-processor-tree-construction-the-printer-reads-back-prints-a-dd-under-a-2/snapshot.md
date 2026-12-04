## tokenizes: tokens

```
open[0,5|1,4] open[5,20|6,19] open[20,24|21,23] text[24,25] close[25,30|27,29] close[30,46|32,45] close[46,52|48,51] end=52
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,52] name="svg" svg name[1,4] content[5,46] startTag[0,5] endTag[46,52]
        childNodes: Element[5,46] name="foreignObject" svg name[6,19] content[20,46] startTag[5,20]
          childNodes: Element[20,30] name="dd" name[21,23] content[24,25] startTag[20,24] endTag[25,30]
            childNodes: Text[24,25] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<svg><foreignObject><dd>x</dd></foreignObject></svg>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,52] name="svg" svg name[1,4] content[5,46] startTag[0,5] endTag[46,52]
        childNodes: Element[5,46] name="foreignObject" svg name[6,19] content[20,46] startTag[5,20]
          childNodes: Element[20,30] name="dd" name[21,23] content[24,25] startTag[20,24] endTag[25,30]
            childNodes: Text[24,25] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```
