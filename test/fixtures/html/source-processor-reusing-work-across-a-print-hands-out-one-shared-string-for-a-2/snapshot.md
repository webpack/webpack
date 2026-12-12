## tokenizes: tokens

```
open[0,6|1,5] open[6,15|7,14] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,15] name="body" name[1,5] content[6,15] startTag[0,6]
      childNodes: Element[6,15] name="section" name[7,14] content[15,15] startTag[6,15]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[15,15]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<body><SECTION></SECTION></body>
```

## prints {"mode":"minify"}: code

```
<body><section></section></body>
```

## prints {"mode":"copy"}: code

```
<body><SECTION>
```
