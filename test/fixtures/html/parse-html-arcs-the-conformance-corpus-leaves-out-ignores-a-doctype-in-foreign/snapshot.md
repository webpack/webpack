## tokenizes: tokens

```
open[0,5|1,4] doctype[5,20|15,19|-1,-1|-1,-1] open[20,24|21,22|22,23]/ close[24,30|26,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="svg" svg name[1,4] content[5,24] startTag[0,5] endTag[24,30]
        childNodes: Element[20,24] name="g" svg selfClosing name[21,22] content[24,24] startTag[20,24]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[5,20]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<svg><g /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><g/></svg>
```

## prints {"mode":"copy"}: code

```
<svg><!DOCTYPE html><g/></svg>
```
