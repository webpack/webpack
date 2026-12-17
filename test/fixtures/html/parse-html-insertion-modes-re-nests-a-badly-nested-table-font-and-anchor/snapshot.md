## tokenizes: tokens

```
open[0,7|1,6] text[7,8] open[8,12|9,11] text[12,13] open[13,21|14,20] open[21,29|22,28] open[29,33|30,32] close[33,38|35,37] close[38,43|40,42] open[43,47|44,46] text[47,48] open[48,54|49,53] text[54,55] open[55,62|56,61] open[62,66|63,65] close[66,71|68,70] close[71,79|73,78] text[79,80] close[80,84|82,83] text[84,85] open[85,88|86,87] close[88,95|90,94] open[95,101|96,100] close[101,105|103,104] text[105,163] end=163
```

## parses: tree

```
Document[0,163]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[13,29] name="center" name[14,20] content[21,29] startTag[13,21]
        childNodes: Element[21,29] name="center" name[22,28] content[29,29] startTag[21,29]
      childNodes[1]: Element[48,55] name="font" name[49,53] content[54,55] startTag[48,54]
        childNodes: Text[54,55] value="\n"
      childNodes[2]: Element[0,55] name="table" name[1,6] content[7,55] startTag[0,7]
        childNodes[0]: Text[7,8] value="\n"
        childNodes[1]: Element[8,55] name="tbody" name[9,11] content[12,55]
          childNodes[0]: Element[8,38] name="tr" name[9,11] content[12,38] startTag[8,12]
            childNodes[0]: Text[12,13] value="\n"
            childNodes[1]: Element[29,38] name="td" name[30,32] content[33,33] startTag[29,33] endTag[33,38]
          childNodes[1]: Element[43,55] name="tr" name[44,46] content[47,55] startTag[43,47]
            childNodes: Text[47,48] value="\n"
      childNodes[3]: Element[55,79] name="table" name[56,61] content[62,71] startTag[55,62] endTag[71,79]
        childNodes: Element[62,71] name="tbody" name[63,65] content[66,71]
          childNodes: Element[62,66] name="tr" name[63,65] content[66,66] startTag[62,66]
      childNodes[4]: Element[0,95] name="font"
        childNodes[0]: Text[79,80] value="\n"
        childNodes[1]: Element[80,84] name="p" name[81,83] content[84,80] endTag[80,84]
        childNodes[2]: Text[84,85] value="\n"
        childNodes[3]: Element[85,95] name="a" name[86,87] content[88,95] startTag[85,88]
      childNodes[5]: Element[0,105] name="a"
        childNodes: Element[95,105] name="font" name[96,100] content[101,105] startTag[95,101]
      childNodes[6]: Element[0,0] name="font"
        childNodes: Text[105,163] value="\nThis page contains an insanely badly-nested tag sequence."
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[13,21]:unexpected-start-tag-implies-table-voodoo warning[21,29]:unexpected-start-tag-implies-table-voodoo warning[48,54]:unexpected-start-tag-implies-table-voodoo warning[54,55]:unexpected-character-implies-table-voodoo warning[55,62]:unexpected-start-tag-implies-end-tag warning[80,84]:unexpected-end-tag warning[88,95]:adoption-agency-1.3 warning[101,105]:adoption-agency-1.3 warning[163,163]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table>
<tr>
<center><center><td></td></tr><tr>
<font>
<table><tr></tr></table>
</p>
<a></font><font></a>
This page contains an insanely badly-nested tag sequence.
```

## prints {"mode":"minify"}: code

```
<TABLE>
<TR>
<CENTER><CENTER><TD></TD></TR><TR>
<FONT>
<TABLE><tr></tr></TABLE>
</P>
<a></font><font></a>
This page contains an insanely badly-nested tag sequence.
```

## prints {"mode":"copy"}: code

```
<TABLE>
<TR>
<CENTER><CENTER><TD></TD></TR><TR>
<FONT>
<TABLE><tr></tr></TABLE>
</P>
<a></font><font></a>
This page contains an insanely badly-nested tag sequence.
```
