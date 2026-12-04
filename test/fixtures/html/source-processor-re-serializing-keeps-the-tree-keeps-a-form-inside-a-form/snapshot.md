## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] close[11,18|13,17] open[18,24|19,23] end=24
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="form" name[1,5] content[6,6] startTag[0,6]
        childNodes: Element[6,24] name="div" name[7,10] content[11,24] startTag[6,11]
          childNodes: Element[18,24] name="form" name[19,23] content[24,24] startTag[18,24]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[11,18]:end-tag-too-early-ignored warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<form><div></form><form></form></div></form>
```

## prints {"mode":"beautify"}: code

```
<form><div></form><form></form></div></form>
```
