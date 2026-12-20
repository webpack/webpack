## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] open[11,17|12,16] open[17,21|18,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="form" name[1,5] content[6,21] startTag[0,6]
        childNodes[0]: Element[6,17] name="svg" svg name[7,10] content[11,17] startTag[6,11]
          childNodes: Element[11,17] name="form" svg name[12,16] content[17,17] startTag[11,17]
        childNodes[1]: Element[17,21] name="dd" name[18,20] content[21,21] startTag[17,21]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[17,21]:unexpected-html-element-in-foreign-content warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form><svg><form></form></svg><dd></dd></form>
```

## prints {"mode":"minify"}: code

```
<form><svg><form></form></svg><dd></form>
```

## prints {"mode":"copy"}: code

```
<form><svg><form><dd>
```
