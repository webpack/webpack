## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] text[6,10] close[10,14|12,13] open[14,17|15,16] text[17,19] close[19,23|21,22] open[23,26|24,25] text[26,29] close[29,33|31,32] open[33,36|34,35] text[36,40] close[40,44|42,43] open[44,47|45,46] text[47,48] close[48,52|50,51] attr[55,56|58,62|57,58|62,63]" open[52,65|53,54|63,64]/ attr[68,69|71,74|70,71|74,75]" open[65,77|66,67|75,76]/ close[77,81|79,80] text[81,82] end=82
```

## parses: tree

```
Document[0,82]
  childNodes: Element[0,81] name="r" name[1,2] content[3,77] startTag[0,3] endTag[77,81]
    childNodes[0]: Element[3,14] name="a" name[4,5] content[6,10] startTag[3,6] endTag[10,14]
      childNodes: Text[6,10] value="&amp"
    childNodes[1]: Element[14,23] name="b" name[15,16] content[17,19] startTag[14,17] endTag[19,23]
      childNodes: Text[17,19] value="&#"
    childNodes[2]: Element[23,33] name="c" name[24,25] content[26,29] startTag[23,26] endTag[29,33]
      childNodes: Text[26,29] value="&#x"
    childNodes[3]: Element[33,44] name="d" name[34,35] content[36,40] startTag[33,36] endTag[40,44]
      childNodes: Text[36,40] value="&#12"
    childNodes[4]: Element[44,52] name="e" name[45,46] content[47,48] startTag[44,47] endTag[48,52]
      childNodes: Text[47,48] value="&"
    childNodes[5]: Element[52,65] name="f" selfClosing name[53,54] content[65,65] startTag[52,65]
      attributes: Attribute[55,63] name="t" value="&amp" name[55,56] value[58,62]
    childNodes[6]: Element[65,77] name="g" selfClosing name[66,67] content[77,77] startTag[65,77]
      attributes: Attribute[68,75] name="t" value="&#x" name[68,69] value[71,74]
```

## prints {"mode":"beautify"}: code

```
<r><a>&amp</a><b>&#</b><c>&#x</c><d>&#12</d><e>&</e><f t="&amp"/><g t="&#x"/></r>
```

## prints {"mode":"minify"}: code

```
<r><a>&amp;amp</a><b>&amp;#</b><c>&amp;#x</c><d>&amp;#12</d><e>&amp;</e><f t="&amp;amp"/><g t="&amp;#x"/></r>
```

## prints {"mode":"copy"}: code

```
<r><a>&amp</a><b>&#</b><c>&#x</c><d>&#12</d><e>&</e><f t="&amp"/><g t="&#x"/></r>

```
