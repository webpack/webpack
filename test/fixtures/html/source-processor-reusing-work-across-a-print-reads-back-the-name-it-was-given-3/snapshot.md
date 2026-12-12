## tokenizes: tokens

```
open[0,6|1,5] open[6,17|7,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,17] name="body" name[1,5] content[6,17] startTag[0,6]
      childNodes: Element[6,17] name="my-widget" name[7,16] content[17,17] startTag[6,17]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[17,17]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<body><MY-WIDGET></MY-WIDGET></body>
```

## prints {"mode":"minify"}: code

```
<body><my-widget></my-widget></body>
```

## prints {"mode":"copy"}: code

```
<body><MY-WIDGET>
```
