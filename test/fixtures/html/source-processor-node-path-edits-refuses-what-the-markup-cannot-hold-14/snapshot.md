## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] text[15,16] close[16,21|18,20] close[21,26|23,25] open[26,37|27,36] text[37,46] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[26,46] name="plaintext" name[27,36] content[37,46] startTag[26,37]
        childNodes: Text[37,46] value="b</table>"
      childNodes[1]: Element[0,46] name="table" name[1,6] content[7,38] startTag[0,7] endTag[38,46]
        childNodes: Element[7,46] name="tbody" name[8,10] content[11,46]
          childNodes: Element[7,21] name="tr" name[8,10] content[11,21] startTag[7,11]
            childNodes: Element[11,21] name="td" name[12,14] content[15,16] startTag[11,15] endTag[16,21]
              childNodes: Text[15,16] value="a"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[26,37]:unexpected-start-tag-implies-table-voodoo warning[37,38]:unexpected-character-implies-table-voodoo warning[38,39]:unexpected-character-implies-table-voodoo warning[39,40]:unexpected-character-implies-table-voodoo warning[40,41]:unexpected-character-implies-table-voodoo warning[41,42]:unexpected-character-implies-table-voodoo warning[42,43]:unexpected-character-implies-table-voodoo warning[43,44]:unexpected-character-implies-table-voodoo warning[44,45]:unexpected-character-implies-table-voodoo warning[45,46]:unexpected-character-implies-table-voodoo warning[46,46]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><tr><td>a</td></tr><plaintext>b</table>
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"td","do":"setName","args":["th"]}]}}: code

```
throws: html syntax: this document prints as written, which would drop the edits a visitor made
```

## prints {"mode":"beautify","visit":{"types":["Element"],"fields":["source"],"exit":false,"at":[{"type":"Element","name":"td","do":"setName","args":["th"]}]}}: visits

```
Element[0,0] source=""
Element[0,0] source=""
Element[0,0] source=""
Element[26,46] source="<plaintext>b</table>"
Element[0,46] source="<table><tr><td>a</td></tr><plaintext>b</table>"
Element[7,46] source="<tr><td>a</td></tr><plaintext>b</table>"
Element[7,21] source="<tr><td>a</td>"
Element[11,21] source="<td>a</td>" !setName
```
