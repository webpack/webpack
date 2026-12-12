## tokenizes: tokens

```
warning[0,0]:unexpected-null-character text[0,1] comment[1,9|5,6|1,5]<!-- text[9,10] comment[10,23|19,20|10,19]<![CDATA[ text[23,24] comment[24,28|26,27|24,26]<! text[28,29] comment[29,34|31,32|29,31]<? text[34,35] doctype[35,47|45,46|-1,-1|-1,-1|-1,-1] text[47,48] attr[51,52|54,55|53,54|55,56]' open[48,58|49,50|56,57]/ text[58,59] close[59,63|61,62] text[63,64] open[64,67|65,66] text[67,68] open[68,70|69,70] open[70,73|71,72] text[73,74] error[77,77]:eof-in-tag open[74,77|75,77] end=77
```

## parses: tree

```
Document[0,77]
  childNodes[0]: Comment[1,9] value="c"
  childNodes[1]: Comment[10,23] value="d"
  childNodes[2]: Comment[24,28] value="X"
  childNodes[3]: ProcessingInstruction[29,34] name="g"
  childNodes[4]: Doctype[35,47] name="i"
  childNodes[5]: Element[48,58] name="k" selfClosing name[49,50] content[58,58] startTag[48,58]
    attributes: Attribute[51,56] name="l" value="m" name[51,52] value[54,55]
  childNodes[6]: Element[64,77] name="q" name[65,66] content[67,77] startTag[64,67]
    childNodes[0]: Text[67,68] value="r"
    childNodes[1]: Element[70,77] name="t" name[71,72] content[73,77] startTag[70,73]
      childNodes: Text[73,74] value="u"
```

## parses: errors

```
warning[0,0]:unexpected-null-character error[77,77]:eof-in-tag
```

## prints {"mode":"beautify"}: code

```
<!--c--><![CDATA[d]]><!X><?g?><!DOCTYPE i><k l='m'/><q>r<t>u</t></q>
```

## prints {"mode":"minify"}: code

```
<?g?><!DOCTYPE i><k l="m"/><q>r<t>u</t></q>
```

## prints {"mode":"copy"}: code

```
"a<!--c-->b<![CDATA[d]]>e<!X>f<?g?>h<!DOCTYPE i>j<k l='m'/>n</k>o<q>r<s<t>u<p\u0000"
```
