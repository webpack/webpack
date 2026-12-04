## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] text[16,17] close[17,28|19,27] text[28,29] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,29] name="body" name[1,5] content[6,29] startTag[0,6]
      childNodes[0]: Element[6,28] name="noframes" name[7,15] content[16,17] startTag[6,16] endTag[17,28]
        childNodes: Text[16,17] value="x"
      childNodes[1]: Text[28,29] value="y"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body><noframes>x</noframes>y</body>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<body><noframes>x</noframes>y
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,29] name="body" name[1,5] content[6,29] startTag[0,6]
      childNodes[0]: Element[6,28] name="noframes" name[7,15] content[16,17] startTag[6,16] endTag[17,28]
        childNodes: Text[16,17] value="x"
      childNodes[1]: Text[28,29] value="y"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
