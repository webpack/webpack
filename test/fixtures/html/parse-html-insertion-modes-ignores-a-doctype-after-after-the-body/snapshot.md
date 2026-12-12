## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] close[12,19|14,18] close[19,26|21,25] doctype[26,41|36,40|-1,-1|-1,-1] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,41] name="html" name[1,5] content[6,41] startTag[0,6]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[6,41] name="body" name[7,11] content[12,41] startTag[6,12]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[26,41]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<html><body></body></html>
```

## prints {"mode":"minify"}: code

```
<body></body></html>
```

## prints {"mode":"copy"}: code

```
<html><body></body></html><!DOCTYPE html>
```
