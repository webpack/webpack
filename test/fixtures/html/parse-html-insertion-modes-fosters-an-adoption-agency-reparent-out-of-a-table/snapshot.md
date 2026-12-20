## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,26|23,25] open[26,33|27,32] open[33,36|34,35] text[36,37] open[37,42|38,41] text[42,43] open[43,46|44,45] text[46,47] close[47,51|49,50] text[51,52] end=52
```

## parses: tree

```
Document[0,52]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,52] name="table" name[16,21] content[22,52] startTag[15,22]
        childNodes: Element[22,52] name="tbody" name[23,25] content[26,52]
          childNodes: Element[22,52] name="tr" name[23,25] content[26,52]
            childNodes: Element[22,52] name="td" name[23,25] content[26,52] startTag[22,26]
              childNodes[0]: Element[33,36] name="i" name[34,35] content[36,36] startTag[33,36]
                childNodes: Text[36,37] value="a"
              childNodes[1]: Element[37,52] name="div" name[38,41] content[42,52] startTag[37,42]
                childNodes[0]: Element[0,51] name="i"
                  childNodes[0]: Text[42,43] value="b"
                  childNodes[1]: Element[43,51] name="b" name[44,45] content[46,51] startTag[43,46]
                    childNodes: Text[46,47] value="c"
                childNodes[1]: Element[0,0] name="b"
                  childNodes: Text[51,52] value="d"
              childNodes[2]: Element[26,52] name="table" name[27,32] content[33,52] startTag[26,33]
```

## parses: errors

```
warning[22,26]:unexpected-cell-in-table-body warning[33,36]:unexpected-start-tag-implies-table-voodoo warning[36,37]:unexpected-character-implies-table-voodoo warning[37,42]:unexpected-start-tag-implies-table-voodoo warning[42,43]:unexpected-character-implies-table-voodoo warning[43,46]:unexpected-start-tag-implies-table-voodoo warning[46,47]:unexpected-character-implies-table-voodoo warning[47,51]:unexpected-end-tag-implies-table-voodoo warning[47,51]:adoption-agency-1.3 warning[47,51]:adoption-agency-1.3 warning[51,52]:unexpected-character-implies-table-voodoo warning[52,52]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><table
  ><td><i>a</i><div><i>b<b>c</b></i><b>d</b></div><table></table></td></table
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><table><td><i>a</i><div><i>b<b>c</b></i><b>d</b></div><table></table></table>
```

## prints {"mode":"copy"}: code

```
<!doctype html><table><td><table><i>a<div>b<b>c</i>d
```
