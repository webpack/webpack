## tokenizes: tokens

```
open[0,7|1,6] open[7,16|8,15] text[16,17] close[17,27|19,26] open[27,34|28,33] open[34,38|35,37] open[38,42|39,41] text[42,43] close[43,51|45,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="table" name[1,6] content[7,43] startTag[0,7] endTag[43,51]
        childNodes[0]: Element[7,27] name="caption" name[8,15] content[16,17] startTag[7,16] endTag[17,27]
          childNodes: Text[16,17] value="x"
        childNodes[1]: Element[27,51] name="tbody" name[28,33] content[34,51] startTag[27,34]
          childNodes: Element[34,51] name="tr" name[35,37] content[38,51] startTag[34,38]
            childNodes: Element[38,51] name="td" name[39,41] content[42,51] startTag[38,42]
              childNodes: Text[42,43] value="y"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><caption>x</caption><tbody><tr><td>y</td></tr></tbody></table>
```

## prints {"mode":"minify"}: code

```
<table><caption>x<tr><td>y</table>
```

## prints {"mode":"copy"}: code

```
<table><caption>x</caption><tbody><tr><td>y</table>
```
