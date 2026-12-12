## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,19|17,18] text[19,20] open[20,27|21,26] text[27,28] open[28,31|29,30] text[31,32] close[32,36|34,35] text[36,37] close[37,41|39,40] text[41,42] end=42
```

## parses: tree

```
Document[0,42]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[15,16] value="a"
      childNodes[1]: Element[16,42] name="i" name[17,18] content[19,42] startTag[16,19]
        childNodes[0]: Text[19,20] value="bc"
        childNodes[1]: Element[28,41] name="b" name[29,30] content[31,37] startTag[28,31] endTag[37,41]
          childNodes: Text[31,37] value="de"
        childNodes[2]: Text[41,42] value="f"
        childNodes[3]: Element[20,42] name="table" name[21,26] content[27,42] startTag[20,27]
```

## parses: errors

```
warning[27,28]:unexpected-character-implies-table-voodoo warning[28,31]:unexpected-start-tag-implies-table-voodoo warning[31,32]:unexpected-character-implies-table-voodoo warning[32,36]:unexpected-end-tag-implies-table-voodoo warning[32,36]:adoption-agency-4.4 warning[36,37]:unexpected-character-implies-table-voodoo warning[37,41]:unexpected-end-tag-implies-table-voodoo warning[41,42]:unexpected-character-implies-table-voodoo warning[42,42]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html>a<i>bc<b>de</b>f<table></table></i>
```

## prints {"mode":"copy"}: code

```
<!doctype html>a<i>b<table>c<b>d</i>e</b>f
```
