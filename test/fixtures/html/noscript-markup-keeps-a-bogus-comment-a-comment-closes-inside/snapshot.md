## tokenizes: tokens

```
open[0,10|1,9] comment[10,32|14,29|10,14]<!-- text[32,35] attr[38,42|44,45|43,44|45,46]" open[35,47|36,37] text[47,48] close[48,52|50,51] attr[55,57|59,60|58,59|60,61]" open[52,62|53,54] text[62,63] close[63,67|65,66] end=67
```

## parses: tree

```
Document[0,67]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,33] name="noscript" name[1,9] content[10,33] startTag[0,10]
        childNodes[0]: Comment[10,32] value="</noscript><!x "
        childNodes[1]: Text[32,33] value=" "
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[33,35] value="y>"
      childNodes[1]: Element[35,52] name="a" name[36,37] content[47,48] startTag[35,47] endTag[48,52]
        attributes: Attribute[38,46] name="href" value="x" name[38,42] value[44,45]
        childNodes: Text[47,48] value="z"
      childNodes[2]: Element[52,67] name="b" name[53,54] content[62,63] startTag[52,62] endTag[63,67]
        attributes: Attribute[55,61] name="id" value="y" name[55,57] value[59,60]
        childNodes: Text[62,63] value="w"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[33,35]:char-in-head-noscript
```

## prints {"mode":"beautify"}: code

```
<noscript><!--</noscript><!x --> y><a href="x">z</a><b id="y">w</b>
```

## prints {"mode":"minify"}: code

```
<noscript><!--</noscript><!x --> y><a href=x>z</a><b id=y>w</b>
```
