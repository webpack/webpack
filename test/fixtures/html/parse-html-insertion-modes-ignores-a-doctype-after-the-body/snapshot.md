## tokenizes: tokens

```
open[0,6|1,5] close[6,13|8,12] doctype[13,28|23,27|-1,-1|-1,-1] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,28] name="body" name[1,5] content[6,28] startTag[0,6]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[13,28]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<body></body>
```

## prints {"mode":"copy"}: code

```
<body></body><!DOCTYPE html>
```
