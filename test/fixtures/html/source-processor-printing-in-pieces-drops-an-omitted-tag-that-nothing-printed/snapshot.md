## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,12] name="html" name[1,5] content[6,12] startTag[0,6]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[6,12] name="body" name[7,11] content[12,12] startTag[6,12]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><body></body></html>
```

## prints {"mode":"minify"}: code

```
<body></body>
```

## prints {"mode":"copy"}: code

```
<html><body>
```
