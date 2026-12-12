## tokenizes: tokens

```
open[0,7|1,6] open[7,12|8,11] text[12,21] close[21,27|23,26] open[27,31|28,30] open[31,35|32,34] text[35,37] close[37,42|39,41] close[42,47|44,46] close[47,55|49,54] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,27] name="div" name[8,11] content[12,21] startTag[7,12] endTag[21,27]
        childNodes: Text[12,21] value="Misplaced"
      childNodes[1]: Element[0,55] name="table" name[1,6] content[7,47] startTag[0,7] endTag[47,55]
        childNodes: Element[27,47] name="tbody" name[28,30] content[31,47]
          childNodes: Element[27,42] name="tr" name[28,30] content[31,42] startTag[27,31]
            childNodes: Element[31,42] name="td" name[32,34] content[35,37] startTag[31,35] endTag[37,42]
              childNodes: Text[35,37] value="OK"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,12]:unexpected-start-tag-implies-table-voodoo warning[12,13]:unexpected-character-implies-table-voodoo warning[13,14]:unexpected-character-implies-table-voodoo warning[14,15]:unexpected-character-implies-table-voodoo warning[15,16]:unexpected-character-implies-table-voodoo warning[16,17]:unexpected-character-implies-table-voodoo warning[17,18]:unexpected-character-implies-table-voodoo warning[18,19]:unexpected-character-implies-table-voodoo warning[19,20]:unexpected-character-implies-table-voodoo warning[20,21]:unexpected-character-implies-table-voodoo warning[21,27]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<div>Misplaced</div><table><tr><td>OK</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<div>Misplaced</div><table><tr><td>OK</table>
```

## prints {"mode":"copy"}: code

```
<table><div>Misplaced</div><tr><td>OK</td></tr></table>
```
