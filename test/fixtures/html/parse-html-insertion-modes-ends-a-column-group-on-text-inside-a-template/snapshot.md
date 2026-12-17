## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,21|17,20] text[21,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,26] name="body" name[1,5] content[6,26] startTag[0,6]
      childNodes: Element[6,26] name="template" name[7,15] content[16,26] startTag[6,16]
        content: DocumentFragment[0,0]
          childNodes: Element[16,21] name="col" selfClosing name[17,20] content[21,21] startTag[16,21]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[21,22]:unexpected-char-in-column-group warning[22,23]:unexpected-char-in-column-group warning[23,24]:unexpected-char-in-column-group warning[24,25]:unexpected-char-in-column-group warning[25,26]:unexpected-char-in-column-group warning[26,26]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<body><template><col /></template></body>
```

## prints {"mode":"copy"}: code

```
<body><template><col>Hello
```

## prints {"mode":"minify"}: code

```
<body><template><col></template></body>
```
