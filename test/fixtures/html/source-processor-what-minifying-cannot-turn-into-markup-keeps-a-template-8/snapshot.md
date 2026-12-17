## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] warning[23,24]:invalid-first-character-of-tag-name text[22,44] open[44,48|45,47] open[48,52|49,51] text[52,53] close[53,58|55,57] close[58,63|60,62] warning[65,66]:invalid-first-character-of-tag-name text[63,72] close[72,80|74,79] end=80
```

## parses: tree

```
Document[0,80]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[22,44] value="<%= a %><%= b %>c<%= d %>"
      childNodes[1]: Element[15,80] name="table" name[16,21] content[22,72] startTag[15,22] endTag[72,80]
        childNodes: Element[44,72] name="tbody" name[45,47] content[48,72]
          childNodes: Element[44,58] name="tr" name[45,47] content[48,58] startTag[44,48]
            childNodes: Element[48,58] name="td" name[49,51] content[52,53] startTag[48,52] endTag[53,58]
              childNodes: Text[52,53] value="x"
```

## parses: errors

```
warning[23,24]:invalid-first-character-of-tag-name warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[22,44]:unexpected-character-implies-table-voodoo warning[65,66]:invalid-first-character-of-tag-name warning[63,64]:unexpected-character-implies-table-voodoo warning[64,65]:unexpected-character-implies-table-voodoo warning[65,66]:unexpected-character-implies-table-voodoo warning[66,67]:unexpected-character-implies-table-voodoo warning[67,68]:unexpected-character-implies-table-voodoo warning[68,69]:unexpected-character-implies-table-voodoo warning[69,70]:unexpected-character-implies-table-voodoo warning[70,71]:unexpected-character-implies-table-voodoo warning[71,72]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<!doctype html>&lt;%= a %&gt;&lt;%= b %&gt;c&lt;%= d %&gt;<table
  ><tr><td>x</td></tr></table
>
```

## prints {"mode":"minify"}: code

```
<!doctype html>&lt;%= a %>&lt;%= b %>c&lt;%= d %><table><tr><td>x</table>
```

## prints {"mode":"copy"}: code

```
<!doctype html><table><%= a %>&lt;%= b %&gt;<tr><td>x</td></tr>c<%= d %></table>
```
