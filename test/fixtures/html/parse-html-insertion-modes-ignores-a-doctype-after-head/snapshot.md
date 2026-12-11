## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] close[12,19|14,18] doctype[19,34|29,33|-1,-1|-1,-1] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,34] name="html" name[1,5] content[6,34] startTag[0,6]
    childNodes[0]: Element[6,12] name="head" name[7,11] content[12,12] startTag[6,12]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[19,34]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<html><head></head></html>
```

## prints {"mode":"minify"}: code

```
<head></head>
```

## prints {"mode":"copy"}: code

```
<html><head></head><!DOCTYPE html>
```
