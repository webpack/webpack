## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] text[16,17] close[17,28|19,27] text[28,29] open[29,32|30,31] text[32,33] close[33,37|35,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,37] name="body" name[1,5] content[6,37] startTag[0,6]
      childNodes[0]: Element[6,28] name="noscript" name[7,15] content[16,17] startTag[6,16] endTag[17,28]
        childNodes: Text[16,17] value="a"
      childNodes[1]: Text[28,29] value=" "
      childNodes[2]: Element[29,37] name="p" name[30,31] content[32,33] startTag[29,32] endTag[33,37]
        childNodes: Text[32,33] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body><noscript>a</noscript> <p>x</p></body>
```

## prints {"mode":"minify"}: code

```
<body><noscript>a</noscript> <p>x</body>
```

## prints {"mode":"copy"}: code

```
<body><noscript>a</noscript> <p>x</p>
```
