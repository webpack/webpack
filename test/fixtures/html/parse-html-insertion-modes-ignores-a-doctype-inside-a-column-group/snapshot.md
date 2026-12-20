## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] doctype[17,32|27,31|-1,-1|-1,-1] close[32,43|34,42] close[43,51|45,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="table" name[1,6] content[7,43] startTag[0,7] endTag[43,51]
        childNodes: Element[7,32] name="colgroup" name[8,16] content[17,32] startTag[7,17]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[17,32]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<table><colgroup></colgroup></table>
```

## prints {"mode":"minify"}: code

```
<table><colgroup></table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup><!DOCTYPE html></colgroup></table>
```
