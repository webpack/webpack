## tokenizes: tokens

```
open[0,6|1,5] open[6,14|7,13] close[14,21|16,20] open[21,27|22,26] end=27
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="form" name[1,5] content[6,6] startTag[0,6]
        childNodes: Element[6,27] name="button" name[7,13] content[14,27] startTag[6,14]
          childNodes: Element[21,27] name="form" name[22,26] content[27,27] startTag[21,27]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[14,21]:end-tag-too-early-ignored warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<form><button></form><form></form></button></form>
```

## prints {"mode":"beautify"}: code

```
<form><button></form><form></form></button></form>
```
