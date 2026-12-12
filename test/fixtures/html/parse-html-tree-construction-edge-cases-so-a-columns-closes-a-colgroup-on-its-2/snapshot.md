## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] open[17,24|18,23] open[24,28|25,27] open[28,32|29,31] text[32,33] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="table" name[1,6] content[7,33] startTag[0,7]
        childNodes[0]: Element[7,17] name="colgroup" name[8,16] content[17,17] startTag[7,17]
        childNodes[1]: Element[17,33] name="tbody" name[18,23] content[24,33] startTag[17,24]
          childNodes: Element[24,33] name="tr" name[25,27] content[28,33] startTag[24,28]
            childNodes: Element[28,33] name="td" name[29,31] content[32,33] startTag[28,32]
              childNodes: Text[32,33] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[33,33]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><colgroup></colgroup><tbody><tr><td>x</td></tr></tbody></table>
```

## prints {"mode":"minify"}: code

```
<table><colgroup><tr><td>x</table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup><tbody><tr><td>x
```
