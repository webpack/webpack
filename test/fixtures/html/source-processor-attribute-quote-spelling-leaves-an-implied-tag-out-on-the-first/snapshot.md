## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] comment[17,25|21,22|17,21]<!-- open[25,30|26,29] open[30,34|31,33] open[34,38|35,37] text[38,39] close[39,47|41,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="table" name[1,6] content[7,39] startTag[0,7] endTag[39,47]
        childNodes[0]: Element[7,30] name="colgroup" name[8,16] content[17,30] startTag[7,17]
          childNodes[0]: Comment[17,25] value="c"
          childNodes[1]: Element[25,30] name="col" selfClosing name[26,29] content[30,30] startTag[25,30]
        childNodes[1]: Element[30,47] name="tbody" name[31,33] content[34,47]
          childNodes: Element[30,47] name="tr" name[31,33] content[34,47] startTag[30,34]
            childNodes: Element[34,47] name="td" name[35,37] content[38,47] startTag[34,38]
              childNodes: Text[38,39] value="a"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><colgroup><!--c--><col /></colgroup><tr><td>a</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><col><tr><td>a</table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup><!--c--><col><tr><td>a</table>
```
