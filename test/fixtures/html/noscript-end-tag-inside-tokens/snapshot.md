## tokenizes: tokens

```
comment[0,18|4,15|0,4]<!-- attr[21,26|28,50|27,28|50,51]" attr[52,56|58,60|57,58|60,61]" open[18,62|19,20] text[62,63] close[63,67|65,66] open[67,74|68,73] attr[77,82|84,95|83,84|95,96]" open[74,97|75,76] text[97,98] close[98,102|100,101] close[102,110|104,109] text[110,111] end=111
```

## parses: tree

```
Document[0,111]
  childNodes[0]: Comment[0,18] value="</noscript>"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[18,67] name="p" name[19,20] content[62,63] startTag[18,62] endTag[63,67]
        attributes[0]: Attribute[21,51] name="title" value="</noscript></noscript>" name[21,26] value[28,50]
        attributes[1]: Attribute[52,61] name="lang" value="en" name[52,56] value[58,60]
        childNodes: Text[62,63] value="x"
      childNodes[1]: Element[74,102] name="p" name[75,76] content[97,98] startTag[74,97] endTag[98,102]
        attributes: Attribute[77,96] name="title" value="</noscript>" name[77,82] value[84,95]
        childNodes: Text[97,98] value="y"
      childNodes[2]: Element[67,110] name="table" name[68,73] content[74,102] startTag[67,74] endTag[102,110]
      childNodes[3]: Text[110,111] value="\n"
```

## parses: errors

```
warning[18,62]:expected-doctype-but-got-start-tag warning[74,97]:unexpected-start-tag-implies-table-voodoo warning[97,98]:unexpected-character-implies-table-voodoo warning[98,102]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<!--</noscript>--><p title="</noscript></noscript>" lang="en">x</p><p
  title="</noscript>"
  >y</p
><table></table>

```

## prints {"mode":"minify"}: code

```
<p title="</noscript></noscript>" lang=en>x<p title="</noscript>">y</p><table></table>

```

## prints {"mode":"copy"}: code

```
<!--</noscript>--><p title="</noscript></noscript>" lang="en">x</p><table><p title="</noscript>">y</p></table>

```
