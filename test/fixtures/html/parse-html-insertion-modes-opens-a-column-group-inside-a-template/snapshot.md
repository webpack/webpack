## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,21|17,20] open[21,31|22,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,31] name="body" name[1,5] content[6,31] startTag[0,6]
      childNodes: Element[6,31] name="template" name[7,15] content[16,31] startTag[6,16]
        content: DocumentFragment[0,0]
          childNodes: Element[16,21] name="col" selfClosing name[17,20] content[21,21] startTag[16,21]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[21,31]:unexpected-start-tag warning[31,31]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<body><template><col /></template></body>
```

## prints {"mode":"copy"}: code

```
<body><template><col><colgroup>
```

## prints {"mode":"minify"}: code

```
<body><template><col></template></body>
```
