## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] attr[18,26|27,35] open[11,36|12,17] open[36,41|37,40] attr[44,49|50,51] open[41,52|42,43] open[52,57|53,56] text[57,58] close[58,63|60,62] text[63,64] close[64,74|66,73] end=74
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,74] name="rt" name[1,3] content[4,74] startTag[0,4]
        childNodes[0]: Element[11,36] name="input" selfClosing name[12,17] content[36,36] startTag[11,36]
          attributes: Attribute[18,35] name="disabled" value="disabled" name[18,26] value[27,35]
        childNodes[1]: Element[36,41] name="svg" svg name[37,40] content[41,41] startTag[36,41]
        childNodes[2]: Element[41,52] name="p" name[42,43] content[52,52] startTag[41,52]
          attributes: Attribute[44,51] name="class" value="x" name[44,49] value[50,51]
        childNodes[3]: Text[63,64] value="x"
        childNodes[4]: Element[4,74] name="table" name[5,10] content[11,74] startTag[4,11]
          childNodes: Element[52,58] name="colgroup" name[53,56] content[57,58]
            childNodes[0]: Element[52,57] name="col" selfClosing name[53,56] content[57,57] startTag[52,57]
            childNodes[1]: Text[57,58] value=" "
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag warning[11,36]:unexpected-start-tag-implies-table-voodoo warning[36,41]:unexpected-start-tag-implies-table-voodoo warning[41,52]:unexpected-html-element-in-foreign-content warning[41,52]:unexpected-start-tag-implies-table-voodoo warning[58,63]:unexpected-end-tag-implies-table-voodoo warning[58,63]:unexpected-end-tag warning[63,64]:unexpected-character-implies-table-voodoo warning[64,74]:unexpected-end-tag warning[74,74]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<rt><table><input disabled><svg></svg><p class=x></p><col> x</table>
```

## prints {"mode":"beautify","transforms":{"collapseBooleanAttributes":false}}: code

```
<rt><table><input disabled=disabled><svg></svg><p class=x></p><col> x</table></rt>
```

## prints {"mode":"minify","transforms":{"collapseBooleanAttributes":false}}: code

```
<rt><table><input disabled=disabled><svg></svg><p class=x></p><col> x</table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,74] name="rt" name[1,3] content[4,74] startTag[0,4]
        childNodes[0]: Element[11,36] name="input" selfClosing name[12,17] content[36,36] startTag[11,36]
          attributes: Attribute[18,35] name="disabled" value="disabled" name[18,26] value[27,35]
        childNodes[1]: Element[36,41] name="svg" svg name[37,40] content[41,41] startTag[36,41]
        childNodes[2]: Element[41,52] name="p" name[42,43] content[52,52] startTag[41,52]
          attributes: Attribute[44,51] name="class" value="x" name[44,49] value[50,51]
        childNodes[3]: Text[63,64] value="x"
        childNodes[4]: Element[4,74] name="table" name[5,10] content[11,74] startTag[4,11]
          childNodes: Element[52,58] name="colgroup" name[53,56] content[57,58]
            childNodes[0]: Element[52,57] name="col" selfClosing name[53,56] content[57,57] startTag[52,57]
            childNodes[1]: Text[57,58] value=" "
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag warning[11,36]:unexpected-start-tag-implies-table-voodoo warning[36,41]:unexpected-start-tag-implies-table-voodoo warning[41,52]:unexpected-html-element-in-foreign-content warning[41,52]:unexpected-start-tag-implies-table-voodoo warning[58,63]:unexpected-end-tag-implies-table-voodoo warning[58,63]:unexpected-end-tag warning[63,64]:unexpected-character-implies-table-voodoo warning[64,74]:unexpected-end-tag warning[74,74]:expected-closing-tag-but-got-eof
```
