## tokenizes: tokens

```
open[0,7|1,6] open[7,16|8,15] text[16,17] close[17,27|19,26] open[27,35|28,34] text[35,38] close[38,47|40,46] open[47,51|48,50] open[51,55|52,54] text[55,56] close[56,64|58,63] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,64] name="table" name[1,6] content[7,56] startTag[0,7] endTag[56,64]
        childNodes[0]: Element[7,27] name="caption" name[8,15] content[16,17] startTag[7,16] endTag[17,27]
          childNodes: Text[16,17] value="x"
        childNodes[1]: Element[27,47] name="script" name[28,34] content[35,38] startTag[27,35] endTag[38,47]
          childNodes: Text[35,38] value="a()"
        childNodes[2]: Element[47,64] name="tbody" name[48,50] content[51,64]
          childNodes: Element[47,64] name="tr" name[48,50] content[51,64] startTag[47,51]
            childNodes: Element[51,64] name="td" name[52,54] content[55,64] startTag[51,55]
              childNodes: Text[55,56] value="y"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><caption>x</caption><script>a()</script><tr><td>y</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><caption>x</caption><script>a()</script><tr><td>y</table>
```

## prints {"mode":"copy"}: code

```
<table><caption>x</caption><script>a()</script><tr><td>y</table>
```
