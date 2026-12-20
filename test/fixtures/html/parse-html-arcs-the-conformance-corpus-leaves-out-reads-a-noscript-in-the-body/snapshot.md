## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,19|17,18] text[19,20] close[20,31|22,30] text[31,32] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,32] name="body" name[1,5] content[6,32] startTag[0,6]
      childNodes[0]: Element[6,31] name="noscript" name[7,15] content[16,20] startTag[6,16] endTag[20,31]
        childNodes: Element[16,31] name="b" name[17,18] content[19,31] startTag[16,19]
          childNodes: Text[19,20] value="x"
      childNodes[1]: Element[0,0] name="b"
        childNodes: Text[31,32] value="y"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[20,31]:unexpected-end-tag warning[32,32]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<body><noscript><b>x</noscript>y</body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,32] name="body" name[1,5] content[6,32] startTag[0,6]
      childNodes[0]: Element[6,31] name="noscript" name[7,15] content[16,20] startTag[6,16] endTag[20,31]
        childNodes: Text[16,20] value="<b>x"
      childNodes[1]: Text[31,32] value="y"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"copy"}: code

```
<body><noscript><b>x</noscript>y
```
