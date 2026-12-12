## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] text[15,16] close[16,24|18,23] open[24,33|25,32] text[33,34] close[34,44|36,43] close[44,52|46,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,52] name="table" name[1,6] content[7,44] startTag[0,7] endTag[44,52]
        childNodes[0]: Element[7,24] name="tbody" name[8,10] content[11,16] endTag[16,24]
          childNodes: Element[7,24] name="tr" name[8,10] content[11,24] startTag[7,11]
            childNodes: Element[11,24] name="td" name[12,14] content[15,24] startTag[11,15]
              childNodes: Text[15,16] value="x"
        childNodes[1]: Element[24,44] name="caption" name[25,32] content[33,34] startTag[24,33] endTag[34,44]
          childNodes: Text[33,34] value="c"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><tr><td>x</td></tr></tbody><caption>c</caption></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td>x</tbody><caption>c</table>
```

## prints {"mode":"copy"}: code

```
<table><tr><td>x</tbody><caption>c</caption></table>
```
