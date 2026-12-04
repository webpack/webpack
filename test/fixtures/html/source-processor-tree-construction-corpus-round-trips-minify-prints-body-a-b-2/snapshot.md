## tokenizes: tokens

```
open[0,6|1,5] warning[9,10]:invalid-processing-instruction-target comment[6,11|7,10|6,7]< warning[14,15]:invalid-processing-instruction-target comment[11,16|12,15|11,12]< comment[16,24|17,23|16,17]< close[24,31|26,30] end=31
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,31] name="body" name[1,5] content[6,24] startTag[0,6] endTag[24,31]
      childNodes[0]: Comment[6,11] value="?a$"
      childNodes[1]: Comment[11,16] value="?b$"
      childNodes[2]: ProcessingInstruction[16,24] name="good"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[9,10]:invalid-processing-instruction-target warning[14,15]:invalid-processing-instruction-target
```

## prints {"mode":"minify"}: code

```
<body><?a$><?b$><?good?></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,31] name="body" name[1,5] content[6,24] startTag[0,6] endTag[24,31]
      childNodes[0]: Comment[6,11] value="?a$"
      childNodes[1]: Comment[11,16] value="?b$"
      childNodes[2]: ProcessingInstruction[16,24] name="good"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[9,10]:invalid-processing-instruction-target warning[14,15]:invalid-processing-instruction-target
```
