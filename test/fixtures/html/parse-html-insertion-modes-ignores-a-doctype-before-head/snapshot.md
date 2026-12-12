## tokenizes: tokens

```
open[0,6|1,5] doctype[6,21|16,20|-1,-1|-1,-1] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,21] name="html" name[1,5] content[6,21] startTag[0,6]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[6,21]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<html></html>
```

## prints {"mode":"copy"}: code

```
<html><!DOCTYPE html>
```
