## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] text[13,14] close[14,22|16,21] text[22,23] end=23
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,23] name="body" name[1,5] content[6,23] startTag[0,6]
      childNodes[0]: Element[6,22] name="title" name[7,12] content[13,14] startTag[6,13] endTag[14,22]
        childNodes: Text[13,14] value="x"
      childNodes[1]: Text[22,23] value="y"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body><title>x</title>y</body>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<body><title>x</title>y
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,23] name="body" name[1,5] content[6,23] startTag[0,6]
      childNodes[0]: Element[6,22] name="title" name[7,12] content[13,14] startTag[6,13] endTag[14,22]
        childNodes: Text[13,14] value="x"
      childNodes[1]: Text[22,23] value="y"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
