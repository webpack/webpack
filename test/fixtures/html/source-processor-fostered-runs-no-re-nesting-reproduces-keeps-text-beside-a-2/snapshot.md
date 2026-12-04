## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] attr[18,26|27,35] open[11,36|12,17] open[36,41|37,40] close[41,47|43,46] attr[50,55|56,57] open[47,58|48,49] close[58,62|60,61] open[62,67|63,66] text[67,69] close[69,77|71,76] close[77,82|79,81] end=82
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,82] name="rt" name[1,3] content[4,77] startTag[0,4] endTag[77,82]
        childNodes[0]: Element[11,36] name="input" selfClosing name[12,17] content[36,36] startTag[11,36]
          attributes: Attribute[18,35] name="disabled" value="disabled" name[18,26] value[27,35]
        childNodes[1]: Element[36,47] name="svg" svg name[37,40] content[41,41] startTag[36,41] endTag[41,47]
        childNodes[2]: Element[47,62] name="p" name[48,49] content[58,58] startTag[47,58] endTag[58,62]
          attributes: Attribute[50,57] name="class" value="x" name[50,55] value[56,57]
        childNodes[3]: Text[68,69] value="x"
        childNodes[4]: Element[4,77] name="table" name[5,10] content[11,69] startTag[4,11] endTag[69,77]
          childNodes: Element[62,68] name="colgroup" name[63,66] content[67,68]
            childNodes[0]: Element[62,67] name="col" selfClosing name[63,66] content[67,67] startTag[62,67]
            childNodes[1]: Text[67,68] value=" "
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag warning[11,36]:unexpected-start-tag-implies-table-voodoo warning[36,41]:unexpected-start-tag-implies-table-voodoo warning[47,58]:unexpected-start-tag-implies-table-voodoo warning[58,62]:unexpected-end-tag-implies-table-voodoo warning[68,69]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"minify"}: code

```
<rt><table><input disabled><svg></svg><p class=x></p><col> x</table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,82] name="rt" name[1,3] content[4,77] startTag[0,4] endTag[77,82]
        childNodes[0]: Element[11,36] name="input" selfClosing name[12,17] content[36,36] startTag[11,36]
          attributes: Attribute[18,35] name="disabled" value="disabled" name[18,26] value[27,35]
        childNodes[1]: Element[36,47] name="svg" svg name[37,40] content[41,41] startTag[36,41] endTag[41,47]
        childNodes[2]: Element[47,62] name="p" name[48,49] content[58,58] startTag[47,58] endTag[58,62]
          attributes: Attribute[50,57] name="class" value="x" name[50,55] value[56,57]
        childNodes[3]: Text[68,69] value="x"
        childNodes[4]: Element[4,77] name="table" name[5,10] content[11,69] startTag[4,11] endTag[69,77]
          childNodes: Element[62,68] name="colgroup" name[63,66] content[67,68]
            childNodes[0]: Element[62,67] name="col" selfClosing name[63,66] content[67,67] startTag[62,67]
            childNodes[1]: Text[67,68] value=" "
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag warning[11,36]:unexpected-start-tag-implies-table-voodoo warning[36,41]:unexpected-start-tag-implies-table-voodoo warning[47,58]:unexpected-start-tag-implies-table-voodoo warning[58,62]:unexpected-end-tag-implies-table-voodoo warning[68,69]:unexpected-character-implies-table-voodoo
```
