## tokenizes: tokens

```
open[0,7|1,6] doctype[7,22|17,21|-1,-1|-1,-1] open[22,26|23,25] open[26,30|27,29] text[30,31] close[31,39|33,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[22,39] name="tbody" name[23,25] content[26,39]
          childNodes: Element[22,39] name="tr" name[23,25] content[26,39] startTag[22,26]
            childNodes: Element[26,39] name="td" name[27,29] content[30,39] startTag[26,30]
              childNodes: Text[30,31] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,22]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<table><tr><td>x</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td>x</table>
```

## prints {"mode":"copy"}: code

```
<table><!DOCTYPE html><tr><td>x</table>
```
