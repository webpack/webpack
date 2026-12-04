## tokenizes: tokens

```
open[0,4|1,3] open[4,9|5,8] open[9,15|10,14] open[15,23|16,22] close[23,32|25,31] end=32
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="li" name[1,3] content[4,32] startTag[0,4]
        childNodes: Element[4,32] name="svg" svg name[5,8] content[9,32] startTag[4,9]
          childNodes: Element[9,32] name="html" svg name[10,14] content[15,32] startTag[9,15]
            childNodes: Element[15,32] name="script" svg name[16,22] content[23,23] startTag[15,23] endTag[23,32]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[32,32]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<li><svg><html><script></script></html></svg>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="li" name[1,3] content[4,32] startTag[0,4]
        childNodes: Element[4,32] name="svg" svg name[5,8] content[9,32] startTag[4,9]
          childNodes: Element[9,32] name="html" svg name[10,14] content[15,32] startTag[9,15]
            childNodes: Element[15,32] name="script" svg name[16,22] content[23,23] startTag[15,23] endTag[23,32]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[32,32]:expected-closing-tag-but-got-eof
```
