## tokenizes: tokens

```
open[0,6|1,5] open[6,15|7,14] text[15,16] end=16
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,16] name="body" name[1,5] content[6,16] startTag[0,6]
      childNodes[0]: Element[6,15] name="bgsound" selfClosing name[7,14] content[15,15] startTag[6,15]
      childNodes[1]: Text[15,16] value="A"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body><bgsound>A</body>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<body><bgsound>A
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,16] name="body" name[1,5] content[6,16] startTag[0,6]
      childNodes[0]: Element[6,15] name="bgsound" selfClosing name[7,14] content[15,15] startTag[6,15]
      childNodes[1]: Text[15,16] value="A"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
