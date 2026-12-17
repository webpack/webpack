## tokenizes: tokens

```
attr[3,4|6,7|5,6|7,8]" open[0,9|1,2] open[9,16|10,15] attr[23,24|26,26|25,26|26,27]" attr[28,29|31,32|30,31|32,33]' attr[34,35|37,38|36,37|38,39]" warning[40,41]:unexpected-solidus-in-tag attr[41,42|44,50|43,44|50,51]" attr[52,53|55,55|54,55|55,56]" warning[56,57]:missing-whitespace-between-attributes attr[56,57|58,59] attr[60,61|63,69|62,63|69,70]" attr[71,72|74,77|73,74|77,78]" open[16,79|17,22] open[79,83|80,82] open[83,87|84,86] open[87,91|88,90] close[91,99|93,98] close[99,103|101,102] end=103
```

## parses: tree

```
Document[0,103]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,103] name="b" name[1,2] content[9,99] startTag[0,9] endTag[99,103]
        attributes: Attribute[3,8] name="x" value="1" name[3,4] value[6,7]
        childNodes[0]: Element[79,91] name="li" name[80,82] content[83,91] startTag[79,83]
          childNodes: Element[83,91] name="ul" name[84,86] content[87,91] startTag[83,87]
            childNodes: Element[87,91] name="li" name[88,90] content[91,91] startTag[87,91]
        childNodes[1]: Element[9,99] name="table" name[10,15] content[16,91] startTag[9,16] endTag[91,99]
          childNodes: Element[16,91] name="tfoot" name[17,22] content[79,91] startTag[16,79]
            attributes[0]: Attribute[23,27] name="a" name[23,24] value[26,26]
            attributes[1]: Attribute[28,33] name="b" value="x" name[28,29] value[31,32]
            attributes[2]: Attribute[34,39] name="c" value="z" name[34,35] value[37,38]
            attributes[3]: Attribute[41,51] name="d" value="z" name[41,42] value[44,50]
            attributes[4]: Attribute[52,56] name="e" name[52,53] value[55,55]
            attributes[5]: Attribute[56,59] name="f" value="g" name[56,57] value[58,59]
            attributes[6]: Attribute[60,70] name="h" value="<%x" name[60,61] value[63,69]
            attributes[7]: Attribute[71,78] name="i" value="x y" name[71,72] value[74,77]
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag warning[40,41]:unexpected-solidus-in-tag warning[56,57]:missing-whitespace-between-attributes warning[79,83]:unexpected-start-tag-implies-table-voodoo warning[83,87]:unexpected-start-tag-implies-table-voodoo warning[87,91]:unexpected-start-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<b x="1"
  ><table
    ><tfoot a="" b='x' c="z"/ d="&#x7a;" e=""f=g h="&lt;%x" i="x y"><li
        ><ul><li></table></b>
```

## prints {"mode":"minify"}: code

```
<b x=1><table><tfoot a b=x c="z"/ d=z e=""f=g h="&lt;%x" i="x y"><li><ul><li></table></b>
```

## prints {"mode":"copy"}: code

```
<b x="1"><table><tfoot a="" b='x' c="z"/ d="&#x7a;" e=""f=g h="&lt;%x" i="x y"><li><ul><li></table></b>
```
