## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] close[16,27|18,26] text[27,28] end=28
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,28] name="body" name[1,5] content[6,28] startTag[0,6]
      childNodes[0]: Element[6,16] name="basefont" selfClosing name[7,15] content[16,16] startTag[6,16]
      childNodes[1]: Text[27,28] value="A"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[16,27]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<body><basefont>A</body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,28] name="body" name[1,5] content[6,28] startTag[0,6]
      childNodes[0]: Element[6,16] name="basefont" selfClosing name[7,15] content[16,16] startTag[6,16]
      childNodes[1]: Text[27,28] value="A"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[16,27]:unexpected-end-tag
```
