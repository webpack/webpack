## tokenizes: tokens

```
open[0,8|1,7] text[8,9] close[9,18|11,17] attr[21,24|-1,-1] open[18,25|19,20] text[25,26] close[26,30|28,29] attr[33,36|37,40] open[30,41|31,32] text[41,42] close[42,46|44,45] attr[49,52|54,57|53,54|57,58]" open[46,59|47,48] text[59,60] close[60,64|62,63] warning[71,72]:missing-attribute-value attr[67,70|71,71] open[64,72|65,66] text[72,73] close[73,77|75,76] open[77,81|78,79|79,80]/ end=81
```

## parses: tree

```
Document[0,81]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,18] name="script" name[1,7] content[8,9] startTag[0,8] endTag[9,18]
        childNodes: Text[8,9] value="x"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[18,30] name="a" name[19,20] content[25,26] startTag[18,25] endTag[26,30]
        attributes: Attribute[21,24] name="foo" name[21,24]
        childNodes: Text[25,26] value="y"
      childNodes[1]: Element[30,46] name="b" name[31,32] content[41,42] startTag[30,41] endTag[42,46]
        attributes: Attribute[33,40] name="foo" value="bar" name[33,36] value[37,40]
        childNodes: Text[41,42] value="z"
      childNodes[2]: Element[46,64] name="c" name[47,48] content[59,60] startTag[46,59] endTag[60,64]
        attributes: Attribute[49,58] name="foo" value="bar" name[49,52] value[54,57]
        childNodes: Text[59,60] value="w"
      childNodes[3]: Element[64,77] name="d" name[65,66] content[72,73] startTag[64,72] endTag[73,77]
        attributes: Attribute[67,71] name="foo" name[67,70] value[71,71]
        childNodes: Text[72,73] value="v"
      childNodes[4]: Element[77,81] name="e" name[78,79] content[81,81] startTag[77,81]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[71,72]:missing-attribute-value warning[77,81]:non-void-html-element-start-tag-with-trailing-solidus warning[81,81]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<script>x</script><a foo>y</a><b foo="bar">z</b><c foo="bar"
  >w</c
><d foo=>v</d><e /></e>
```

## prints {"mode":"minify"}: code

```
<script>x</script><a foo>y</a><b foo=bar>z</b><c foo=bar>w</c><d foo>v</d><e></e>
```

## prints {"mode":"copy"}: code

```
<script>x</script><a foo>y</a><b foo=bar>z</b><c foo="bar">w</c><d foo=>v</d><e/>
```

## parses {"entry":"tokenize","options":{"skipsAfter":"every open tag"}}: tokens

```
open[0,8|1,7] close[9,18|11,17] attr[21,24|-1,-1] open[18,25|19,20] close[26,30|28,29] attr[33,36|37,40] open[30,41|31,32] close[42,46|44,45] attr[49,52|54,57|53,54|57,58]" open[46,59|47,48] close[60,64|62,63] warning[71,72]:missing-attribute-value attr[67,70|71,71] open[64,72|65,66] close[73,77|75,76] open[77,81|78,79|79,80]/ end=82
```
