## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,21|17,20] close[21,32|23,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,32] name="body" name[1,5] content[6,32] startTag[0,6]
      childNodes: Element[6,32] name="template" name[7,15] content[16,32] startTag[6,16]
        content: DocumentFragment[0,0]
          childNodes: Element[16,21] name="col" selfClosing name[17,20] content[21,21] startTag[16,21]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[21,32]:unexpected-end-tag warning[32,32]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<body><template><col /></template></body>
```

## prints {"mode":"copy"}: code

```
<body><template><col></colgroup>
```

## prints {"mode":"minify"}: code

```
<body><template><col></template></body>
```
