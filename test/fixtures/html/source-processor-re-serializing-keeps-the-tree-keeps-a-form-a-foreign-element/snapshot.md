## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] open[11,17|12,16] end=17
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="form" name[1,5] content[6,17] startTag[0,6]
        childNodes: Element[6,17] name="svg" svg name[7,10] content[11,17] startTag[6,11]
          childNodes: Element[11,17] name="form" svg name[12,16] content[17,17] startTag[11,17]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[17,17]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<form><svg><form></form></svg></form>
```

## prints {"mode":"beautify"}: code

```
<form><svg><form></form></svg></form>
```
