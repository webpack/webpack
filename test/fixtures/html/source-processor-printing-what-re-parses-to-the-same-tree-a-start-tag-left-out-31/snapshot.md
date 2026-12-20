## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,19|17,18] close[19,30|21,29] close[30,37|32,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,37] name="body" name[1,5] content[6,30] startTag[0,6] endTag[30,37]
      childNodes: Element[6,30] name="noscript" name[7,15] content[16,19] startTag[6,16] endTag[19,30]
        childNodes: Element[16,30] name="i" name[17,18] content[19,30] startTag[16,19]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[19,30]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<body><noscript><i></noscript></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,37] name="body" name[1,5] content[6,30] startTag[0,6] endTag[30,37]
      childNodes: Element[6,30] name="noscript" name[7,15] content[16,19] startTag[6,16] endTag[19,30]
        childNodes: Text[16,19] value="<i>"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
