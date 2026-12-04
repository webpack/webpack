## tokenizes: tokens

```
open[0,6|1,5] open[6,15|7,14] close[15,25|17,24] text[25,26] end=26
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,26] name="body" name[1,5] content[6,26] startTag[0,6]
      childNodes[0]: Element[6,15] name="bgsound" selfClosing name[7,14] content[15,15] startTag[6,15]
      childNodes[1]: Text[25,26] value="A"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[15,25]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<body><bgsound>A</body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,26] name="body" name[1,5] content[6,26] startTag[0,6]
      childNodes[0]: Element[6,15] name="bgsound" selfClosing name[7,14] content[15,15] startTag[6,15]
      childNodes[1]: Text[25,26] value="A"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[15,25]:unexpected-end-tag
```
